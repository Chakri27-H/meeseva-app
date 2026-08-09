/**
 * Decodes a UIDAI-style KYC XML string into clean JSON, auto-detecting and
 * decoding any base64-encoded values it finds along the way — including
 * base64 values that are themselves XML (parsed recursively) and base64
 * values that are binary/images (turned into data URIs).
 *
 * Browser port of the reference `decodeKycXml.js` Node script: same
 * algorithm, but using atob/Uint8Array/TextDecoder instead of Node's Buffer,
 * and fast-xml-parser via ESM instead of require(). No file-system/CLI parts
 * — this only ever runs in the browser, against an XML string already in
 * memory (the API response).
 */

import { XMLParser } from 'fast-xml-parser'
import type { KycPoa, KycPoi, KycResData } from './types'

const xmlParserOptions = {
  ignoreAttributes: false,
  attributeNamePrefix: '',
  textNodeName: '#text',
  parseAttributeValue: false,
  trimValues: true,
}

type DecodedNode = string | number | boolean | null | DecodedNode[] | { [key: string]: DecodedNode }

/** Heuristic check: does this string look like base64 data worth decoding? */
function looksLikeBase64(str: string): boolean {
  const s = str.trim()
  if (s.length < 16 || s.length % 4 !== 0) return false
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(s)) return false
  return true
}

/** Decode base64 to raw bytes, round-tripping to reject anything that isn't cleanly base64. */
function tryBase64Decode(str: string): Uint8Array | null {
  try {
    const binary = atob(str)
    const reencoded = btoa(binary)
    if (reencoded.replace(/=+$/, '') !== str.replace(/=+$/, '')) return null
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
    return bytes
  } catch {
    return null
  }
}

/** Detect common binary/image magic bytes. */
function detectBinaryMime(bytes: Uint8Array): string | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg'
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  )
    return 'image/png'
  if (
    bytes.length >= 4 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46
  )
    return 'application/pdf'
  return null
}

const textDecoder = new TextDecoder('utf-8', { fatal: false })

/**
 * Recursively walk a parsed-XML JS object and, for every string leaf,
 * attempt base64 decoding. If the decoded content is itself XML, parse it
 * recursively (same decoding applied). If it's binary, emit a data URI.
 * Otherwise, if it's plain decodable text, use the decoded text.
 */
function decodeBase64Fields(node: DecodedNode): DecodedNode {
  if (Array.isArray(node)) return node.map(decodeBase64Fields)

  if (node !== null && typeof node === 'object') {
    const out: { [key: string]: DecodedNode } = {}
    for (const [key, value] of Object.entries(node)) out[key] = decodeBase64Fields(value)
    return out
  }

  if (typeof node === 'string' && looksLikeBase64(node)) {
    const bytes = tryBase64Decode(node)
    if (!bytes) return node

    const mime = detectBinaryMime(bytes)
    if (mime) {
      return { _encoding: 'base64', _type: mime, dataUri: `data:${mime};base64,${node.trim()}` }
    }

    const text = textDecoder.decode(bytes)
    const looksLikeXml = /^\s*<\?xml|^\s*<[a-zA-Z]/.test(text)
    const printableRatio = text.length === 0 ? 0 : text.replace(/[^\x20-\x7E\r\n\t]/g, '').length / text.length

    if (looksLikeXml && printableRatio > 0.95) {
      return { _encoding: 'base64+xml', decoded: parseXmlToJson(text) }
    }
    if (printableRatio > 0.95) {
      return { _encoding: 'base64', decoded: text }
    }
    // Not clearly text or a known binary type — leave as raw base64.
    return node
  }

  return node
}

/** Parse an XML string into JSON, then recursively decode any base64 fields. */
export function parseXmlToJson(xmlString: string): DecodedNode {
  const parser = new XMLParser(xmlParserOptions)
  const raw = parser.parse(xmlString) as DecodedNode
  return decodeBase64Fields(raw)
}

/** Generic entry point — mirrors the reference script's `decodeKycXml`. */
export function decodeKycXml(xmlString: string): DecodedNode {
  return parseXmlToJson(xmlString)
}

function asRecord(node: DecodedNode | undefined): Record<string, DecodedNode> {
  if (node !== null && typeof node === 'object' && !Array.isArray(node)) {
    return node as Record<string, DecodedNode>
  }
  throw new Error('Unexpected KYC XML shape: expected an object node')
}

function asString(node: DecodedNode | undefined, field: string): string {
  if (typeof node === 'string') return node
  throw new Error(`Unexpected KYC XML shape: expected "${field}" to be a string`)
}

function optionalString(node: DecodedNode | undefined): string | undefined {
  return typeof node === 'string' ? node : undefined
}

/**
 * Typed extraction on top of the generic decoder: parses a checkotp.htm
 * `responseXML` (already base64-decoded to an XML string by the caller) into
 * the specific UIDAI KYC fields this app actually displays.
 */
export function parseKycResponse(xmlString: string): KycResData {
  const root = asRecord(parseXmlToJson(xmlString))
  const kycRes = asRecord(root['KycRes'])
  const uidData = asRecord(kycRes['UidData'])

  const poiNode = asRecord(uidData['Poi'])
  const poi: KycPoi = {
    name: asString(poiNode['name'], 'Poi.name'),
    dob: asString(poiNode['dob'], 'Poi.dob'),
    gender: asString(poiNode['gender'], 'Poi.gender') as KycPoi['gender'],
  }

  const poaNode = asRecord(uidData['Poa'])
  const poa: KycPoa = {
    co: optionalString(poaNode['co']),
    house: optionalString(poaNode['house']),
    street: optionalString(poaNode['street']),
    lm: optionalString(poaNode['lm']),
    loc: optionalString(poaNode['loc']),
    vtc: optionalString(poaNode['vtc']),
    subdist: optionalString(poaNode['subdist']),
    dist: optionalString(poaNode['dist']),
    state: optionalString(poaNode['state']),
    country: optionalString(poaNode['country']),
    pc: optionalString(poaNode['pc']),
  }

  let photoDataUri: string | undefined
  const phtNode = uidData['Pht']
  if (phtNode !== null && typeof phtNode === 'object' && !Array.isArray(phtNode)) {
    const dataUri = (phtNode as Record<string, DecodedNode>)['dataUri']
    photoDataUri = typeof dataUri === 'string' ? dataUri : undefined
  }

  return {
    uid: asString(uidData['uid'], 'UidData.uid'),
    poi,
    poa,
    photoDataUri,
  }
}

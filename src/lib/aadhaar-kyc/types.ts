/**
 * Types for the MeeSeva Aadhaar OTP Authentication API
 * (meeseva.telangana.gov.in/smsmeesevarest/api/*), per the reference doc.
 */

/** Common envelope returned by both Generationotp.htm and checkotp.htm. */
export type AadhaarApiEnvelope = {
  ret: string
  code: string
  txn: string
  ts: string
  /** '000' on success; anything else is an application-level failure */
  err: string
  errdesc: string
  rrn: string
  ref: string
  /** base64-encoded XML — OTP ack on Generationotp, real KYC data on checkotp */
  responseXML: string
}

export type GenerateOtpResponse = AadhaarApiEnvelope
export type CheckOtpResponse = AadhaarApiEnvelope

/** Proof of Identity, decoded from <Poi> in the UIDAI KYC XML. */
export type KycPoi = {
  name: string
  /** DD-MM-YYYY, as UIDAI returns it */
  dob: string
  gender: 'M' | 'F' | 'T'
}

/** Proof of Address, decoded from <Poa> in the UIDAI KYC XML. */
export type KycPoa = {
  co?: string
  house?: string
  street?: string
  lm?: string
  loc?: string
  vtc?: string
  subdist?: string
  dist?: string
  state?: string
  country?: string
  pc?: string
}

/** The decoded, typed shape of a successful checkotp.htm KYC response. */
export type KycResData = {
  /** full 12-digit Aadhaar — mask immediately, never persist or log raw */
  uid: string
  poi: KycPoi
  poa: KycPoa
  /** data URI, e.g. "data:image/jpeg;base64,..." — absent if UIDAI didn't return a photo */
  photoDataUri?: string
}

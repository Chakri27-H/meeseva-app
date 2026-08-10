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

/**
 * Response shape of GET meesevarest/api/details?aadhaarNo=... — a separate,
 * unauthenticated lookup API (no _UserId/_Password, no OTP), distinct from
 * the smsmeesevarest OTP flow above.
 */
export type AadhaarFamilyMember = {
  sno: string
  name: string
  age: string
  aadhaarNo: string
}

export type AadhaarApplicantData = {
  aadhaarNumber: string
  applicantName: string
  mobileNumber: string
  gender: string
  /** YYYY-MM-DD */
  dateOfBirth: string
  address: string
}

export type AadhaarDetailsResponse = {
  /** '000' on success */
  errorCode: string
  errorDesc: string
  applicantData: AadhaarApplicantData
  familyMembers: AadhaarFamilyMember[]
}

/**
 * Response shape of the MeesevaRESTAPIServices "GetXStatusDetailsbyAadhaar"
 * family (ts.meeseva.telangana.gov.in) — one method per certificate type,
 * all sharing this record shape. Fields not every certificate type returns
 * (Total_Income, ServiceType) are optional.
 */
export type CertStatusRecord = {
  Transaction_Id: string
  Application_No: string
  Name: string
  Relation_name: string
  Service_Name: string
  Status: string
  /** DD/MM/YYYY */
  Transaction_Dt: string
  Approved_By: string
  /** DD/MM/YYYY */
  Approved_dt: string
  Remarks: string | null
  /** DD/MM/YYYY */
  Print_Dt: string
  Printed_By: string
  Franchisee_Id: string
  District: string
  Mandal: string
  Village?: string
  Purpose?: string
  /** income certificates only */
  Total_Income?: string
  /** caste certificates only, e.g. "BC" */
  ServiceType?: string
  /** base64-encoded PDF, no data: prefix */
  Certificate: string
}

export type CertStatusResponse = {
  Response: CertStatusRecord[]
  /** 200 on success, "404" (string) when no matching record was found */
  StatusCode: number | string
  StatusMessage: string
}

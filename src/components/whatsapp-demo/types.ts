import type { MutableRefObject } from 'react'

export type Chip = { label: string; act: string }

export type Msg = {
  id: number
  kind: 'notice' | 'pill' | 'bot' | 'card' | 'pdf' | 'user' | 'celebration' | 'nudge'
  text?: string
  time?: string
  title?: string
  rows?: [string, string][]
  footer?: string
  buttons?: Chip[]
  chips?: Chip[]
  filename?: string
  meta?: string
  caption?: string
}

export type NewMsg = Omit<Msg, 'id' | 'time'> & { time?: string }

export type ServiceDef = {
  id: string
  label: string
  emoji: string
  authority: string
  file: string
  rows: [string, string][]
  doneText?: string
}

export type Nudge = {
  id: string
  tag: string
  title: string
  text: string
  toast: string
  buttons: Chip[]
}

/** The in-progress "review → approve/edit" flow for a single service or bill. */
export type FlowState = {
  svc?: ServiceDef
  rows?: [string, string][]
  awaiting?: 'approval' | 'field' | 'value'
  field?: string
}

export type FlowRef = MutableRefObject<FlowState>

/** Shared dependencies every action/routing function needs. */
export type ChatCtx = {
  send: (items: NewMsg[]) => void
  flow: FlowRef
  pushNudge: (n: Nudge) => void
}

export interface TerminalEntry {
  readonly key: string
  readonly value: string
  readonly status: 'accent' | 'green' | 'default'
}

export const terminalEntries: readonly TerminalEntry[] = [
  { key: 'TARGET', value: '0xFD71...2A9', status: 'accent' },
  { key: 'KYC_LINK', value: 'IDENTIFIED', status: 'green' },
  { key: 'TIMEZONE', value: 'UTC+5/+6', status: 'default' },
  { key: 'SERIAL', value: '5+ INCIDENTS', status: 'accent' },
]

export const terminalFooter = '> KuCoin_KYC confirmed @ block 21,852,793'

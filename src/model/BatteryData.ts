export interface BatteryData {
    id: number
    eui: string
    deviceCategory: number
    name: string
    temp: SensorValues
    current: SensorValues
    voltage: SensorValues
    impedance: SensorValues
    status: DecisionStatus
    createdDate: string
}

export type DecisionStatus = 'NORMAL'  | 'FAIL' | 'WARNING'

interface SensorValues {
    value: number
    status: DecisionStatus
    errorMessage: string
}

export interface BatteryZone {
    id: number
    name: string
}

export interface BatteryLog {
    id: number
    eui: string
    msgLogId: number
    temp: number
    current: number
    impedance: number
    voltage: number
    status: string
    createdDate?: string,
    lastModifiedDate?: string,
}
export interface BatteryModelGroup {
    id?: string
    name: string
    modelName: string
    tempHigh: number
    tempLow: number
    currentHigh: number
    currentLow: number
    voltageHigh: number
    voltageLow: number
    impedanceThreshold: number
}
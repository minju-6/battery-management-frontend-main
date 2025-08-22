import {atom} from "recoil";
import {BatteryData} from "@/model/BatteryData";

export const BatteryDataList = atom<Map<string, BatteryData>>({
    key: 'BatteryDataList',
    default: new Map<string, BatteryData>()
})
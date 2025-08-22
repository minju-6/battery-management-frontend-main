'use client'
import {useEffect} from 'react';
import {useRecoilState} from 'recoil';
import useBatteryListFetch from '@/components/hooks/useBatteryListFetch';
import {BatteryData} from '@/model/BatteryData';
import {BatteryDataList} from "@/atoms/batteryDataList";

type props = {
    children: React.ReactNode;
}

const BatteryDataProvider = ({ children }: props) => {
    const { data: batteryList } = useBatteryListFetch();
    const [batteryDataList, setBatteryDataList] = useRecoilState<Map<string, BatteryData>>(BatteryDataList);

    useEffect(() => {
        if (batteryList && batteryList.body.length > 0) {
            const batteryDataSet = new Map<string, BatteryData>();

            batteryList.body.forEach((battery: BatteryData) => {
                batteryDataSet.set(battery.eui, battery);
            });

            setBatteryDataList(batteryDataSet);
        }
    }, [batteryList, setBatteryDataList]);

    return <>{children}</>;
};

export default BatteryDataProvider;

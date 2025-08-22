'use client'

import React, {useEffect, useState} from 'react';
import SubMenuItem from "@/components/batteryGroup/subHeader/SubMenuItem";
import {usePathname} from "next/navigation";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";

const SubMenuContent = () => {
    const pathName = usePathname();
    const {data} = useBatteryGroupListFetch();

    const [activeMenu, setActiveMenu] = useState<string>('bms-manager/battery/group');
    const [defaultGroup, setDefaultGroup] = useState<string>('');

    useEffect(() => {
        if (data && data.body && data.body.length > 0) {
            setDefaultGroup(data.body[0].id);
        } else {
            setDefaultGroup('');
        }
    }, [data]);

    if (!data) return null;

    return (
        <>
            <ul className="sub-gnb">
                <SubMenuItem href={`/bms-manager/battery/group/${defaultGroup}`} label="배터리관리"
                             isActive={pathName.startsWith(`/bms-manager/battery/group`) ? "active" : ''}
                             onClick={() => setActiveMenu(`/bms-manager/battery/group/${defaultGroup}`)}/>
                <SubMenuItem href="/bms-manager/sensor" label="데이터관리"
                             isActive={pathName === '/bms-manager/sensor' ? "active" : ''}
                             onClick={() => setActiveMenu('/bms-manager/sensor')}/>
                <SubMenuItem href="/bms-manager/user" label="사용자관리"
                             isActive={pathName === '/bms-manager/user' ? "active" : ''}
                             onClick={() => setActiveMenu('/bms-manager/user')}/>
                <SubMenuItem href="/bms-manager/pulse" label="pulse관리"
                             isActive={pathName === '/bms-manager/pulse' ? "active" : ''}
                             onClick={() => setActiveMenu('/bms-manager/pulse')}/>
            </ul>
        </>
    );
};

export default SubMenuContent;

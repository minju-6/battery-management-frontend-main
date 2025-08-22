import React from 'react';
import BatteryGroupHeader from "@/components/batteryGroup/sidebar/BatteryGroupHeader";
import BatteryGroupBody from "@/components/batteryGroup/sidebar/BatteryGroupBody";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";
import useDelBatteryGroup from "@/components/hooks/useDelBatteryGroup";
import {BatteryZone} from "@/model/BatteryData";
import {notification} from "@/components/util/notification";
import {useRouter} from "next/navigation";
import RegisterBatteryGroupTrigger
    from "@/components/batteryGroup/sidebar/RegisterBatteryGroup/RegisterBatteryGroupTrigger";

type Props = {
    id: string
    selectedGroup: number | null;
};

const BatteryGroupList = ({ id, selectedGroup }: Props) => {
    const { data } = useBatteryGroupListFetch();
    const router = useRouter();
    const delGroup = useDelBatteryGroup();

    if(!data) return null;

    const handleClick = (groupId: number) => {
        router.push(`/bms-manager/battery/group/${groupId}`)
    };

    const handleDelGroup = () => {
        if (selectedGroup == null) return;
        if (window.confirm('삭제하시겠습니까?')) {
            delGroup.mutate({ id: selectedGroup }, {
                onSuccess: () => {
                    notification("구역이 삭제되었습니다.", "success")
                },
                onError: () => {
                    notification("해당 구역에 설치된 배터리가 있어 삭제할 수 없습니다.", "error")
                }
            });
        }

    };

    return (
        <ul className="group-list">
            <BatteryGroupHeader/>
            {data?.body.map((group: BatteryZone, idx: number) => (
                <BatteryGroupBody
                    key={idx}
                    groupId={id}
                    isActive={selectedGroup === group.id}
                    groupName={group.name}
                    onClick={() => handleClick(group.id)}
                    onDelClick={() => handleDelGroup()}
                />
            ))}
            <RegisterBatteryGroupTrigger/>
        </ul>
    );
};

export default BatteryGroupList;

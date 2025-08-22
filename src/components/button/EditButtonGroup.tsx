import React from 'react';
import DeleteButton from "@/components/button/DeleteButton";
import UpdateBatteryGroupTrigger from "@/components/batteryGroup/sidebar/UpdateBatteryGroup/UpdateBatteryGroupTrigger";

type Props = {
    id: string
    onDelClick?: () => void
}

const EditButtonGroup = ({id, onDelClick}: Props) => {
    return (
        <div>
            <UpdateBatteryGroupTrigger id={id}/>
            <DeleteButton onDelClick={onDelClick} />
        </div>
    );
};

export default EditButtonGroup;

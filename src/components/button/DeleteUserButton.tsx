import React from 'react';
import {UserData} from "@/model/UserData";
import useDelUser from "@/components/hooks/useDelUser";
import {notification} from "@/components/util/notification";

type Props = {
    user: UserData;
};

const DeleteUserButton = ({user}: Props) => {
    const {mutate: deleteUser} = useDelUser();

    const handleDelete = () => {
        if (confirm('삭제하시겠습니까?')) {
            deleteUser(user.id, {
                onSuccess: () => {
                    notification('사용자가 삭제되었습니다.', 'success')
                },
                onError: () => {
                    notification('삭제를 실패하였습니다.', 'error')
                }
            });
        }
    };

    return (
        <button className="i-btn-gray" onClick={handleDelete}>
            <i className="fas fa-trash-alt"></i>
        </button>
    );
};

export default DeleteUserButton;

import React from 'react';
import {z} from "zod";
import {UserData} from "@/model/UserData";
import useUpdateUser from "@/components/hooks/useUpdateUser";
import {SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {notification} from "@/components/util/notification";
import CaptionMsg from "@/components/batteryGroup/sidebar/CaptionMsg";
import FormLabel from "@/components/util/FormLabel";
import ModalBottom from "@/components/modal/ModalBottom";

const schema = z.object({
    password: z.string(),
    passwordCheck: z.string(),
}).refine(data => data.password === data.passwordCheck, {
    message: "비밀번호가 일치하지 않습니다.",
    path: ["passwordCheck"]
});

type User = z.infer<typeof schema>;

type Props = {
    msg: string;
    user: UserData;
    onClose: () => void;
};

const ModifyPasswordForm = ({ msg, user, onClose }: Props) => {
    const updateUser = useUpdateUser(user.id);
    const { register, formState: { errors }, handleSubmit } = useForm<User>({
        resolver: zodResolver(schema),
    });

    const onSubmit: SubmitHandler<User> = (data) => {
        updateUser.mutate({
            password: data.password,
        }, {
            onSuccess: () => {
                notification("수정을 완료하였습니다.", "success");
                onClose();
            },
            onError: () => {
                notification('수정에 실패하였습니다.', 'error');
                onClose();
            }
        });
    };

    return (
        <>
            <div className="modal-body">
                <CaptionMsg
                    cName="p-5 bg-secondary-100 text-md text-primary w-full rounded-md"
                    msg={msg}
                />

                <div className="modal-list">
                    <div className="form-group">
                        <FormLabel cName="form-tit" label="비밀번호" htmlFor="password"/>
                        <div className="form-conts">
                            <input
                                id="password"
                                type="password"
                                className="input"
                                placeholder="내용을 입력하세요"
                                {...register('password')}
                            />
                        </div>
                        {errors.password && <p className="text-red-600 mt-1">{errors.password.message}</p>}
                    </div>

                    <div className="form-group">
                        <FormLabel cName="form-tit" label="비밀번호 확인" htmlFor="passwordCheck"/>
                        <div className="form-conts">
                            <input
                                id="passwordCheck"
                                type="password"
                                className="input"
                                placeholder="내용을 입력하세요"
                                {...register('passwordCheck')}
                            />
                        </div>
                        {errors.passwordCheck && <p className="text-red-600 mt-1">{errors.passwordCheck.message}</p>}
                    </div>
                </div>
            </div>
            <ModalBottom onClick={onClose} onSubmit={handleSubmit(onSubmit)} />
        </>
    );
};

export default ModifyPasswordForm;

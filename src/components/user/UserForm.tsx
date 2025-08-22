import React from 'react';
import FormLabel from "@/components/util/FormLabel";
import {z} from "zod";
import {SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import ModalBottom from "@/components/modal/ModalBottom";
import CaptionMsg from "@/components/batteryGroup/sidebar/CaptionMsg";
import useAddUser from "@/components/hooks/useAddUser";
import {notification} from "@/components/util/notification";

const userSchema = z.object({
    nickname: z.string().min(1, { message: '사용자 이름은 필수입니다.' }).regex( /^[가-힣a-zA-Z]+$/, {message: '문자만 허용됩니다.'}),
    username: z.string().min(1, {message: '아이디는 필수입니다.'}),
    password: z.string().min(1, {message: '비밀번호는 필수입니다.'}),
    phone: z.string().regex(/^[0-9]{2,3}-[0-9]{3,4}-[0-9]{4}$/, {message: '유효하지 않은 전화번호입니다.'}),

})

type User = z.infer<typeof userSchema>;

type props = {
    msg: string
    onClose: () => void
}
const UserForm = ({msg, onClose}: props) => {
    const addUser = useAddUser();
    const {register, formState: {errors}, handleSubmit} = useForm<User>({
        resolver: zodResolver(userSchema),
    });

    const onSubmit: SubmitHandler<User> = (data) => {
        addUser.mutate({
            nickname: data.nickname,
            username: data.username,
            password: data.password,
            phone: data.phone,
        }, {
            onSuccess: () => {
                notification("등록을 완료하였습니다.", "success")
                onClose()
            },
            onError: () => {
                notification(`등록에 실패하였습니다.`, "error");
                onClose()
            }
        })
    }

    return (
        <>
            <div className="modal-body">
                <CaptionMsg
                    cName="p-5 bg-secondary-100 text-md text-primary w-full rounded-md"
                    msg={msg}
                />

                <div className="modal-list">
                    <div className="form-group">
                        <FormLabel cName="form-tit" label="사용자 이름" htmlFor="nickname"/>
                        <div className="form-conts">
                            <input
                                id="nickname"
                                type="text"
                                className="input"
                                placeholder="내용을 입력하세요"
                                autoComplete="off"
                                {...register('nickname')}
                            />
                        </div>
                        {errors.nickname && <p className="text-red-600 mt-1">{errors.nickname.message}</p>}
                    </div>
                    <div className="form-group">
                        <FormLabel cName="form-tit" label="사용자 아이디" htmlFor="username"/>
                        <div className="form-conts">
                            <input
                                id="username"
                                type="text"
                                className="input"
                                placeholder="내용을 입력하세요"
                                autoComplete="off"
                                {...register('username')}
                            />
                        </div>
                        {errors.username && <p className="text-red-600 mt-1">{errors.username.message}</p>}
                    </div>
                    <div className="form-group">
                        <FormLabel cName="form-tit" label="사용자 비밀번호" htmlFor="password"/>
                        <div className="form-conts">
                            <input
                                id="password"
                                type="password"
                                className="input"
                                placeholder="내용을 입력하세요"
                                autoComplete="off"
                                {...register('password')}
                            />
                        </div>
                        {errors.password && <p className="text-red-600 mt-1">{errors.password.message}</p>}
                    </div>
                    <div className="form-group">
                        <FormLabel cName="form-tit" label="사용자 연락처" htmlFor="phone"/>
                        <div className="form-conts">
                            <input
                                id="phone"
                                type="text"
                                className="input"
                                placeholder="내용을 입력하세요"
                                autoComplete="off"
                                {...register('phone')}
                            />
                        </div>
                        {errors.phone && <p className="text-red-600 mt-1">{errors.phone.message}</p>}
                    </div>
                </div>
            </div>
            <ModalBottom onClick={onClose} onSubmit={handleSubmit(onSubmit)}/>
        </>
    );
};

export default UserForm;
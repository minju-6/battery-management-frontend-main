import React, {ChangeEvent, useState} from 'react';
import BatteryGroupTableHeader from "@/components/batteryGroup/batteryGroupTable/BatteryGroupTableHeader";
import BatteryTable from "@/components/batteryGroup/batteryGroupTable/BatteryTable";
import Pagination from "@/components/util/Pagination";
import {BatteryData} from "@/model/BatteryData";
import useDelBatteryCell from "@/components/hooks/useDelBatteryCell";
import DeleteItemButton from "@/components/button/DeleteItemButton";
import {notification} from "@/components/util/notification";
import useDelBatteryList from "@/components/hooks/useDelBatteryList";
import useDeviceCommand from "@/components/hooks/useDeviceCommand";
import DeviceCommandButtonGroup from "@/components/button/DeviceCommandButtonGroup";

type Props = {
    filteredBattery: BatteryData[];
    currentPage: number;
    totalPage: number;
    onPageChange: (page: number) => void;
    search: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    id: string;
};


const BatteryGroupTableContainer = ({filteredBattery, currentPage, totalPage, onPageChange, onChange, search, id}: Props) => {
    const [selectedItems, setSelectedItems] = useState<{id: number; eui: string}[]>([]);
    const {mutate: deleteBatteryCells} = useDelBatteryCell();
    const {mutate: request} = useDeviceCommand();

    const deleteAll = useDelBatteryList(Number(id));

    const handleSelect = (id: number, eui: string) => {
        setSelectedItems((prev) => {
            const existing = prev.find(item => item.id === id);
            if (existing) {
                return prev.filter(item => item.id !== id);
            } else {
                return [...prev, { id, eui }];
            }
        });
    }

    const handleDeleteSelected = () => {
        if(window.confirm("삭제하시겠습니까?")) {
            selectedItems.forEach(({ id }) => {
                deleteBatteryCells({id}, {
                    onSuccess: () => {
                        setSelectedItems([]);
                        notification("선택한 배터리 셀이 삭제되었습니다.", "success");
                    },
                    onError: () => {
                        notification('삭제를 실패하였습니다.', 'error');
                    }
                });
            });
        }
    };

    const handleDeleteAll = () => {
        if(window.confirm("삭제하시겠습니까?")) {
            deleteAll.mutate(undefined,{
                onSuccess: () => {
                    setSelectedItems([]);
                    notification("배터리 셀이 모두 삭제되었습니다.", "success")
                },
                onError: () => {
                    notification('삭제를 실패하였습니다,', 'error')
                }
            });
        }
    };

    const handleCommand = (commandType: string) => {
        if (selectedItems.length === 0) {
            notification("선택된 배터리가 없습니다.", "error");
            return;
        }
        let label = '';
        switch (commandType) {
            case "PULSE_START_REQUEST":
                label = "황산염 제거 시작"
                break;
            case "PULSE_STOP_REQUEST":
                label = "황산염 제거 중지"
                break;
            case "CELL_BALANCING_START_REQUEST":
                label = "셀 밸런싱 시작"
                break;
            case "CELL_BALANCING_STOP_REQUEST":
                label = "셀 밸런싱 중지"
                break;
            default:
                return;
        }

        if (window.confirm(`${label}을 요청하시겠습니까?`)) {
            request({euiList: selectedItems.map(item => item.eui), commandType}, {
                onSuccess: () => {
                    notification(`${label}을 요청 하였습니다.`, "success")
                    setSelectedItems([])
                },
                onError: (error) => {
                    const errorMessage = error?.message || `${label} 요청에 실패하였습니다.`;
                    notification(`${errorMessage}`, "error");
                }
            });
        }
    };
    return (
        <div className="sm:w-9/12 w-full sm:pl-6 sm:mt-0 mt-3">
            <div className="table-area">
                <BatteryGroupTableHeader
                    filteredBattery={filteredBattery}
                    search={search}
                    onChange={onChange}
                />
                <DeviceCommandButtonGroup handleCommand={handleCommand}/>
                <BatteryTable
                    id={id}
                    filteredBattery={filteredBattery}
                    search={search}
                    selectedItems={selectedItems}
                    onSelect={handleSelect}
                />
                <div className="mt-1 mb-2">
                    <Pagination
                        currentPage={currentPage}
                        totalPage={totalPage}
                        onChangePage={onPageChange}
                        limitPage={7}
                    />
                </div>
                <DeleteItemButton onClick={handleDeleteSelected} onDelClick={handleDeleteAll}/>

            </div>
        </div>
    );
};

export default BatteryGroupTableContainer;

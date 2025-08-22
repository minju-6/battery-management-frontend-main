import React from 'react';

type Props = {
    handleCommand: (command: string) => void
}
const DeviceCommandButtonGroup = ({handleCommand}: Props) => {
    return (
        <div className="table-top mb-4">
            <div className="sm:level block mt-3">
                <div className="level-start"></div>
                <div className="sm:level-end block sm:mt-0">
                    <div className="flex flex-wrap items-center justify-end gap-2">
                        <button className="btn btn-secondary" onClick={() => handleCommand("PULSE_START_REQUEST")}>
                            <i className="fas fa-play mr-2"></i>황산염 제거 시작
                        </button>
                        <button className="btn btn-secondary" onClick={() => handleCommand("PULSE_STOP_REQUEST")}>
                            <i className="fas fa-stop mr-2"></i>황산염 제거 중지
                        </button>
                        <button className="btn btn-secondary" onClick={() => handleCommand("CELL_BALANCING_START_REQUEST")}>
                            <i className="fas fa-play mr-2"></i>셀 밸런싱 시작
                        </button>
                        <button className="btn btn-secondary" onClick={() => handleCommand("CELL_BALANCING_STOP_REQUEST")}>
                            <i className="fas fa-stop mr-2"></i>셀 밸런싱 중지
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeviceCommandButtonGroup;
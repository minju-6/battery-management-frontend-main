import React, {useEffect} from 'react';
import * as echarts from 'echarts';
import dayjs from 'dayjs';
import {BatteryLog} from "@/model/BatteryData";

type EChartsOption = echarts.EChartsOption;

type Props = {
    filteredLogs: BatteryLog[]
}

const VoltageImpedanceGraph: React.FC<Props> = ({filteredLogs}) => {
    useEffect(() => {
        const chartDom = document.getElementById('SubEventGraph');
        if (!chartDom) return;

        const batteryChart = echarts.init(chartDom);

        const drawChart = () => {
            const xAxisData: string[] = [];
            const voltageData: number[] = [];
            const impedanceData: number[] = [];

            filteredLogs?.forEach((battery: BatteryLog) => {
                xAxisData.push(dayjs(battery.lastModifiedDate).format('HH:mm'));
                voltageData.push(battery.voltage);
                impedanceData.push(battery.impedance);
            });

            const option: EChartsOption = {
                title: {
                    text: '',
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'cross'
                    }
                },
                legend: {
                    data: ['전압', '임피던스'],
                },

                grid: {
                    left: '5%',
                    right: '5%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: xAxisData,
                },
                yAxis: [
                    {
                        type: 'value',
                        name: '전압',
                        position: 'left',
                        axisLabel: {
                            formatter: `{value} V`
                        }
                    },
                    {
                        type: 'value',
                        name: '임피던스',
                        position: 'right',
                        axisLabel: {
                            formatter: `{value} Ω`
                        }
                    },
                ],
                series: [
                    {
                        name: '전압',
                        type: 'line',
                        data: voltageData,
                        smooth: true,
                        stack: 'stack',
                        yAxisIndex: 0,
                        lineStyle: {
                            width: 3
                        },
                        itemStyle: {
                            color: 'rgba(255, 183, 36, 1)'
                        },
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                {
                                    offset: 0,
                                    color: 'rgba(255, 183, 36, 0.7)'
                                },
                                {
                                    offset: 1,
                                    color: 'rgba(255, 183, 36, 0.1)'
                                }
                            ])
                        },
                    },
                    {
                        name: '임피던스',
                        type: 'line',
                        data: impedanceData,
                        smooth: true,
                        stack: 'stack',
                        yAxisIndex: 1,
                        lineStyle: {
                            width: 3
                        },
                        itemStyle: {
                            color: 'rgba(202, 33, 43, 0.7)',
                        },
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                {
                                    offset: 0,
                                    color: 'rgba(202, 33, 43, 0.5)'
                                },
                                {
                                    offset: 1,
                                    color: 'rgba(202, 33, 43, 0.1)'
                                }
                            ])
                        },
                    },
                ],
            };

            batteryChart.setOption(option);
        };

        drawChart();

        return () => {
            batteryChart.dispose();
        };
    }, [filteredLogs]);

    return (
        <div className="contsbox-area w-full flex-1 sm\:w-\[1000px\">
            <div id="SubEventGraph" style={{ width: '100%', height: '400px' }}></div>
        </div>
    );
};

export default VoltageImpedanceGraph;

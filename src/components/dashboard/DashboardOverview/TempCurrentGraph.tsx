import React, {useEffect} from 'react';
import * as echarts from 'echarts';
import dayjs from 'dayjs';
import {BatteryLog} from "@/model/BatteryData";

type EChartsOption = echarts.EChartsOption;

type Props = {
    filteredLogs: BatteryLog[]
}

const TempCurrentGraph: React.FC<Props> = ({filteredLogs}) => {

    useEffect(() => {
        const chartDom = document.getElementById('LineGraph');
        if (!chartDom) return;

        const batteryChart = echarts.init(chartDom);

        const drawChart = () => {
            const xAxisData: string[] = [];
            const tempData: number[] = [];
            const currentData: number[] = [];

            filteredLogs?.forEach((battery: BatteryLog) => {
                xAxisData.push(dayjs(battery.lastModifiedDate).format('HH:mm'));
                tempData.push(battery.temp);
                currentData.push(battery.current);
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
                    data: ['온도', '전류'],
                },

                grid: {
                    left: '3%',
                    right: '4%',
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
                        name: '온도',
                        position: 'left',
                        axisLabel: {
                            formatter: `{value} ℃`
                        }
                    },
                    {
                        type: 'value',
                        name: '전류',
                        position: 'right',
                        axisLabel: {
                            formatter: `{value} A`
                        }
                    }
                ],
                series: [
                    {
                        name: '온도',
                        type: 'line',
                        data: tempData,
                        smooth: true,
                        stack: 'stack',
                        yAxisIndex: 0,
                        lineStyle: {
                            width: 3
                        },
                        itemStyle: {
                            color: 'rgba(58, 151, 255, 0.7)'
                        },
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                {
                                    offset: 0,
                                    color: 'rgba(58, 151, 255, 0.5)'
                                },
                                {
                                    offset: 1,
                                    color: 'rgba(58, 151, 255, 0.1)'
                                }
                            ])
                        },
                    },
                    {
                        name: '전류',
                        type: 'line',
                        data: currentData,
                        smooth: true,
                        stack: 'total',
                        yAxisIndex: 1,
                        lineStyle: {
                            width: 3,
                        },
                        itemStyle: {
                            color: 'rgba(0, 138, 30, 0.7)'
                        },
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                {
                                    offset: 0,
                                    color: 'rgba(0, 138, 30, 0.5)'
                                },
                                {
                                    offset: 1,
                                    color: 'rgba(0, 138, 30, 0.1)'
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
            <div id="LineGraph" style={{ width: '100%', height: '400px' }}></div>
        </div>
    );
};

export default TempCurrentGraph;


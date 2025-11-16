// src/pages/DashboardPage/DashboardPage.js

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import ReactECharts from 'echarts-for-react'; // 导入 ECharts
import './DashboardPage.css';

// 1. KPI 卡片组件
const KpiCard = ({ title, value, isLoading }) => (
  <div className="kpi-card">
    <div className="kpi-title">{title}</div>
    <div className="kpi-value">{isLoading ? '...' : value}</div>
  </div>
);

// 2. 订单趋势图表组件
const OrderTrendChart = ({ data, isLoading }) => {
  // (后端) 这是 ECharts 的配置对象
  const option = {
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: data.labels || []
    },
    yAxis: { type: 'value' },
    series: [
      {
        data: data.values || [],
        type: 'line',
        smooth: true, // 平滑曲线
        areaStyle: {} // 填充区域
      }
    ]
  };

  return (
    <div className="chart-container">
      {isLoading ? <div>Loading Chart...</div> : <ReactECharts option={option} />}
    </div>
  );
};


const DashboardPage = () => {
  const { t } = useTranslation();
  const [kpis, setKpis] = useState({});
  const [orderTrend, setOrderTrend] = useState({});
  const [loading, setLoading] = useState(true);

  // 3. (后端) 从 API 获取数据
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // (我们使用 MOCK API - 端口 3004)
        const kpiResponse = await axios.get('http://localhost:3004/dashboard-kpis');
        const trendResponse = await axios.get('http://localhost:3004/dashboard-order-trend');

        setKpis(kpiResponse.data);
        setOrderTrend(trendResponse.data);
      } catch (error) {
        console.error("获取仪表盘数据失败:", error);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">{t('Dashboard.Title')}</h1>

      {/* 4. KPI 卡片行 */}
      <div className="kpi-row">
        <KpiCard 
          title={t('Dashboard.TotalGMV')} 
          value={`¥ ${kpis.totalGmv?.toLocaleString()}`} 
          isLoading={loading}
        />
        <KpiCard 
          title={t('Dashboard.TotalOrders')} 
          value={kpis.totalOrders?.toLocaleString()}
          isLoading={loading}
        />
        <KpiCard 
          title={t('Dashboard.ActiveRiders')} 
          value={kpis.activeRiders} 
          isLoading={loading}
        />
        <KpiCard 
          title={t('Dashboard.OrderCompletionRate')} 
          value={`${kpis.completionRate} %`}
          isLoading={loading}
        />
      </div>

      {/* 5. 图表行 */}
      <div className="chart-row">
        <h2>{t('Dashboard.OrderTrend')}</h2>
        <OrderTrendChart data={orderTrend} isLoading={loading} />
      </div>
    </div>
  );
};

export default DashboardPage;
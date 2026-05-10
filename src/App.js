import React, { useState } from "react";
import {
  Search,
  Maximize,
  User,
  Download,
  Calendar,
  RefreshCw,
  BarChart2,
  List,
  ArrowUp,
  ChevronDown,
  Monitor,
  Flame,
  Layout,
  Map,
  Crosshair,
  SlidersHorizontal,
  ChevronRight,
  DownloadCloud,
  Target,
  Briefcase,
  AlertCircle,
  History,
  ArrowDown,
} from "lucide-react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ==========================================
// 1. Mock 数据
// ==========================================
const chartData1 = [
  { name: "云南", value: 90, rate: null, mom: null },
  { name: "河南", value: 75, rate: null, mom: null },
  { name: "江苏", value: 50, rate: null, mom: null },
  { name: "湖北", value: 35, rate: null, mom: null },
  { name: "青海", value: 35, rate: null, mom: null },
  { name: "辽宁", value: 30, rate: null, mom: null },
  { name: "内蒙古", value: 30, rate: null, mom: null },
  { name: "北京", value: 28, rate: null, mom: null },
  { name: "山西", value: 28, rate: null, mom: null },
  { name: "天津", value: 25, rate: null, mom: null },
  { name: "广西", value: 25, rate: null, mom: null },
  { name: "四川", value: 22, rate: null, mom: null },
  { name: "广东", value: 20, rate: null, mom: null },
  { name: "山东", value: 20, rate: null, mom: null },
  { name: "陕西", value: 18, rate: null, mom: null },
  { name: "西藏", value: 15, rate: null, mom: null },
  { name: "重庆", value: 15, rate: null, mom: null },
  { name: "上海", value: 12, rate: null, mom: null },
  { name: "福建", value: 12, rate: null, mom: null },
  { name: "浙江", value: 10, rate: null, mom: null },
];

const chartData2 = [
  { name: "云南", value: 90, rate: 10, mom: null },
  { name: "河南", value: 40, rate: 85, mom: null },
  { name: "内蒙古", value: 45, rate: 30, mom: null },
  { name: "广西", value: 35, rate: 40, mom: null },
  { name: "江苏", value: 30, rate: 45, mom: null },
  { name: "青海", value: 15, rate: 50, mom: null },
  { name: "山东", value: 15, rate: 48, mom: null },
  { name: "湖北", value: 15, rate: 50, mom: null },
  { name: "山西", value: 15, rate: 52, mom: null },
  { name: "广东", value: 15, rate: 48, mom: null },
  { name: "辽宁", value: 15, rate: 50, mom: null },
  { name: "四川", value: 25, rate: 20, mom: null },
  { name: "陕西", value: 20, rate: 50, mom: null },
  { name: "福建", value: 15, rate: 45, mom: null },
  { name: "上海", value: 12, rate: 40, mom: null },
  { name: "西藏", value: 10, rate: 40, mom: null },
  { name: "天津", value: 8, rate: 38, mom: null },
  { name: "安徽", value: 8, rate: 35, mom: null },
  { name: "重庆", value: 8, rate: 35, mom: null },
  { name: "河北", value: 8, rate: 30, mom: null },
];

const chartData3 = [
  { name: "云南", value: 80, rate: 40, mom: null },
  { name: "青海", value: 40, rate: 20, mom: null },
  { name: "新疆", value: 45, rate: 35, mom: null },
  { name: "上海", value: 10, rate: 15, mom: null },
  { name: "广西", value: 40, rate: 30, mom: null },
  { name: "内蒙古", value: 20, rate: 90, mom: null },
  { name: "河南", value: 45, rate: 40, mom: null },
  { name: "山西", value: 15, rate: 25, mom: null },
  { name: "湖北", value: 30, rate: 35, mom: null },
  { name: "江苏", value: 15, rate: 20, mom: null },
  { name: "陕西", value: 25, rate: 30, mom: null },
  { name: "天津", value: 20, rate: 30, mom: null },
  { name: "山东", value: 20, rate: 28, mom: null },
  { name: "辽宁", value: 18, rate: 25, mom: null },
  { name: "福建", value: 20, rate: 45, mom: null },
  { name: "四川", value: 15, rate: 35, mom: null },
  { name: "广东", value: 12, rate: 25, mom: null },
  { name: "北京", value: 12, rate: 30, mom: null },
  { name: "西藏", value: 10, rate: 20, mom: null },
  { name: "安徽", value: 8, rate: 15, mom: null },
];

const chartDataDebt = [
  { name: "云南", value: 3200000, rate: 45, mom: 12 },
  { name: "河南", value: 2800000, rate: 30, mom: -5 },
  { name: "内蒙古", value: 2500000, rate: 50, mom: 8 },
  { name: "广西", value: 2100000, rate: -10, mom: -2 },
  { name: "江苏", value: 1800000, rate: 20, mom: 15 },
  { name: "青海", value: 1500000, rate: 5, mom: 3 },
  { name: "山东", value: 1450000, rate: 15, mom: -8 },
  { name: "湖北", value: 1200000, rate: 40, mom: 20 },
  { name: "山西", value: 1100000, rate: -5, mom: -4 },
  { name: "广东", value: 950000, rate: 25, mom: 10 },
  { name: "辽宁", value: 880000, rate: 35, mom: -1 },
  { name: "四川", value: 820000, rate: 10, mom: 5 },
  { name: "陕西", value: 750000, rate: -15, mom: -10 },
  { name: "福建", value: 680000, rate: 20, mom: 8 },
  { name: "上海", value: 550000, rate: 5, mom: 2 },
  { name: "西藏", value: 420000, rate: -8, mom: -3 },
  { name: "天津", value: 380000, rate: 12, mom: 6 },
  { name: "安徽", value: 310000, rate: 28, mom: 14 },
  { name: "重庆", value: 250000, rate: -2, mom: 1 },
  { name: "河北", value: 180000, rate: 18, mom: 7 },
];

// ==========================================
// 2. Recharts 高保真组件 (支持双折线)
// ==========================================
const RechartsCard = ({
  title,
  data,
  hasLine = false,
  hasMomLine = false,
  barColor = "#1e88e5",
  barName = "到达值",
}) => (
  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col gap-4">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-gray-800 font-medium text-sm">{title}</h3>
      <div className="flex items-center gap-3 text-xs">
        <div className="flex gap-4 mr-4">
          <span className="flex items-center gap-1">
            <div
              className={`w-3 h-3 rounded-sm`}
              style={{ backgroundColor: barColor }}
            ></div>{" "}
            {barName}
          </span>
          {hasLine && (
            <span className="flex items-center gap-1">
              <div className="w-4 h-[2px] bg-orange-400 relative">
                <div className="w-1.5 h-1.5 rounded-full border border-orange-400 bg-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
              </div>{" "}
              同比
            </span>
          )}
          {hasMomLine && (
            <span className="flex items-center gap-1">
              <div className="w-4 h-[2px] bg-purple-500 relative">
                <div className="w-1.5 h-1.5 rounded-full border border-purple-500 bg-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
              </div>{" "}
              环比
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 border border-gray-200 rounded p-1 text-gray-500 bg-gray-50">
          <RefreshCw size={14} className="cursor-pointer hover:text-blue-600" />
          <div className="w-[1px] h-3 bg-gray-300 mx-1"></div>
          <SlidersHorizontal
            size={14}
            className="cursor-pointer hover:text-blue-600"
          />
          <div className="w-[1px] h-3 bg-gray-300 mx-1"></div>
          <List size={14} className="cursor-pointer hover:text-blue-600" />
          <div className="w-[1px] h-3 bg-gray-300 mx-1"></div>
          <BarChart2 size={14} className="cursor-pointer text-blue-600" />
          <div className="w-[1px] h-3 bg-gray-300 mx-1"></div>
          <Download size={14} className="cursor-pointer hover:text-blue-600" />
        </div>
      </div>
    </div>
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 10, right: 10, bottom: 20, left: -10 }}
        >
          <CartesianGrid stroke="#f0f2f5" vertical={false} />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#666", fontSize: 11 }}
            angle={-45}
            textAnchor="end"
            dy={10}
          />
          <YAxis yAxisId="left" hide domain={["auto", "auto"]} />
          <YAxis
            yAxisId="right"
            orientation="right"
            hide
            domain={["auto", "auto"]}
          />
          <Tooltip
            cursor={{ fill: "transparent" }}
            contentStyle={{
              borderRadius: "8px",
              border: "none",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
          />
          <Bar
            yAxisId="left"
            dataKey="value"
            name={barName}
            barSize={14}
            fill={barColor}
            radius={[2, 2, 0, 0]}
          />
          {hasLine && (
            <Line
              yAxisId="right"
              type="linear"
              dataKey="rate"
              name="同比"
              stroke="#ff9800"
              strokeWidth={1.5}
              dot={{
                r: 2.5,
                fill: "#fff",
                stroke: "#ff9800",
                strokeWidth: 1.5,
              }}
            />
          )}
          {hasMomLine && (
            <Line
              yAxisId="right"
              type="linear"
              dataKey="mom"
              name="环比"
              stroke="#a855f7"
              strokeWidth={1.5}
              dot={{
                r: 2.5,
                fill: "#fff",
                stroke: "#a855f7",
                strokeWidth: 1.5,
              }}
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  </div>
);

// ==========================================
// 3. Navbar 组件
// ==========================================
const Navbar = () => (
  <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0 shadow-sm z-10 relative">
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
        <img
          src="/new_logo.svg"
          alt="New Logo"
          className="h-7 w-auto mix-blend-multiply opacity-90"
        />
      </div>
      <span className="ml-4 text-lg font-semibold text-gray-800 border-l-2 border-gray-300 pl-4">
        产品运营管理
      </span>
    </div>
    <div className="absolute left-1/2 transform -translate-x-1/2 flex h-full">
      <div className="px-6 h-full flex items-center text-blue-600 border-b-2 border-blue-600 font-medium bg-blue-50/50">
        场景拓展专班作战地图
      </div>
    </div>
    <div className="flex items-center gap-4 text-gray-600 text-sm">
      <button className="flex items-center gap-1 hover:text-blue-600">
        <DownloadCloud size={16} /> 下载中心
      </button>
      <button className="p-1 hover:bg-gray-100 rounded">
        <Maximize size={16} />
      </button>
      <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 pr-2 rounded">
        <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
          <User size={14} />
        </div>
        <span>岳玫萱</span>
      </div>
    </div>
  </header>
);

// ==========================================
// 4. Sidebar 组件
// ==========================================
const Sidebar = () => (
  <aside className="w-56 bg-white border-r border-gray-200 flex flex-col shrink-0">
    <nav className="flex-1 py-4 overflow-y-auto">
      <div className="px-4 py-2 flex items-center justify-between text-gray-700 cursor-pointer hover:bg-gray-50">
        <div className="flex items-center gap-2 text-sm">
          <Monitor size={16} /> 视联网重点场景
        </div>
        <ChevronRight size={14} className="text-gray-400" />
      </div>
      <div className="px-4 py-2 flex items-center justify-between text-gray-700 cursor-pointer hover:bg-gray-50">
        <div className="flex items-center gap-2 text-sm">
          <Target size={16} /> 明厨亮灶
        </div>
        <ChevronRight size={14} className="text-gray-400" />
      </div>
      <div className="mt-1">
        <div className="px-4 py-2 flex items-center justify-between text-gray-800 font-medium cursor-pointer">
          <div className="flex items-center gap-2 text-sm">
            <Flame size={16} className="text-gray-700" /> 智慧消防
          </div>
          <ChevronDown size={14} className="text-gray-500" />
        </div>
        <div className="flex flex-col mt-1">
          <div className="px-10 py-2.5 text-sm bg-blue-50 text-blue-600 font-medium flex items-center gap-2 border-r-4 border-blue-600 cursor-pointer">
            <BarChart2 size={16} /> 场景运营
          </div>
          <div className="px-10 py-2.5 text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2 cursor-pointer">
            <Map size={16} /> 区域穿透
          </div>
          <div className="px-10 py-2.5 text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2 cursor-pointer">
            <Crosshair size={16} /> 客户穿透
          </div>
        </div>
      </div>
      <div className="px-4 py-2 mt-1 flex items-center justify-between text-gray-700 cursor-pointer hover:bg-gray-50">
        <div className="flex items-center gap-2 text-sm">
          <Layout size={16} /> 智慧干教
        </div>
        <ChevronRight size={14} className="text-gray-400" />
      </div>
    </nav>
  </aside>
);

// ==========================================
// 5. KPI 卡片组件
// ==========================================
const KpiCard = ({ title, children }) => (
  <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 flex flex-col gap-3">
    <div className="text-gray-800 font-medium">{title}</div>
    {children}
  </div>
);

// ==========================================
// 6. 底部数据表格组件
// ==========================================
const DataTable = () => {
  const tableData = [
    {
      id: 1,
      name: "静安区消防救援支队",
      level: 4,
      province: "上海",
      city: "上海",
      ind: "重客二",
      covered: "是",
      type: "标品",
      prod: "和对讲个人",
      time: "2026-04-27",
      newUsers: 0,
      gpt: 0,
      income: "310933.96",
      newDebt: "15,200.00",
      newDebtRate: "82.10%",
      oldDebt: "45,000.00",
      oldDebtRate: "65.30%",
    },
    {
      id: 2,
      name: "云南省森林消防总队",
      level: 2,
      province: "云南",
      city: "昆明",
      ind: "重客二",
      covered: "是",
      type: "标品",
      prod: "和对讲个人",
      time: "2026-04-24",
      newUsers: 983,
      gpt: 0,
      income: "207173.58",
      newDebt: "204,500.00",
      newDebtRate: "95.40%",
      oldDebt: "120,000.00",
      oldDebtRate: "70.15%",
    },
    {
      id: 3,
      name: "虹口区消防救援支队",
      level: 2,
      province: "上海",
      city: "上海",
      ind: "重客二",
      covered: "是",
      type: "标品",
      prod: "和对讲个人",
      time: "2026-02-08",
      newUsers: 0,
      gpt: 0,
      income: "166400.94",
      newDebt: "8,900.00",
      newDebtRate: "98.00%",
      oldDebt: "15,500.00",
      oldDebtRate: "88.20%",
    },
    {
      id: 4,
      name: "天津市消防救援总队",
      level: 2,
      province: "天津",
      city: "天津",
      ind: "重客二",
      covered: "是",
      type: "标品",
      prod: "和对讲个人",
      time: "2026-05-04",
      newUsers: 171,
      gpt: 0,
      income: "133946.71",
      newDebt: "45,000.00",
      newDebtRate: "75.50%",
      oldDebt: "80,000.00",
      oldDebtRate: "50.45%",
    },
    {
      id: 5,
      name: "普陀区消防救援支队",
      level: 4,
      province: "上海",
      city: "上海",
      ind: "重客二",
      covered: "是",
      type: "标品",
      prod: "和对讲个人",
      time: "2026-04-27",
      newUsers: 5,
      gpt: 0,
      income: "119990.54",
      newDebt: "12,000.00",
      newDebtRate: "88.90%",
      oldDebt: "25,000.00",
      oldDebtRate: "72.10%",
    },
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-gray-800 font-medium">客户明细列表</h3>
        <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600">
          <Download size={14} /> 下载
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#1e88e5] text-white">
            <tr>
              {[
                "客户名称",
                "客户层级",
                "注册/纳管省份",
                "注册/纳管地市",
                "归属行业",
                "是否覆盖",
                "订购产品类型",
                "订购产品名称",
                "最新订购时间",
                "新增用户数",
                "订购GPT套餐用户数",
                "26年智慧消防累计收入(元)",
                "新增欠费金额(元)",
                "新增欠费回款率",
                "陈欠金额(元)",
                "陈欠回款率",
              ].map((th, i) => (
                <th key={i} className="px-4 py-3 font-medium flex-nowrap">
                  <div className="flex items-center gap-1">
                    {th} <span className="text-[10px] opacity-70">◆</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, idx) => (
              <tr
                key={row.id}
                className={`border-b border-gray-100 hover:bg-blue-50/50 ${
                  idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                }`}
              >
                <td className="px-4 py-3">{row.name}</td>
                <td className="px-4 py-3 text-center">{row.level}</td>
                <td className="px-4 py-3">{row.province}</td>
                <td className="px-4 py-3">{row.city}</td>
                <td className="px-4 py-3">{row.ind}</td>
                <td className="px-4 py-3">{row.covered}</td>
                <td className="px-4 py-3">{row.type}</td>
                <td className="px-4 py-3">{row.prod}</td>
                <td className="px-4 py-3">{row.time}</td>
                <td className="px-4 py-3 text-right">{row.newUsers}</td>
                <td className="px-4 py-3 text-right">{row.gpt}</td>
                <td className="px-4 py-3 text-right">{row.income}</td>
                <td className="px-4 py-3 text-right text-orange-600">
                  {row.newDebt}
                </td>
                <td className="px-4 py-3 text-right">{row.newDebtRate}</td>
                <td className="px-4 py-3 text-right text-red-600">
                  {row.oldDebt}
                </td>
                <td className="px-4 py-3 text-right">{row.oldDebtRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-end gap-4 text-sm text-gray-600 mt-2">
        <span>共 441 条</span>
        <select className="border border-gray-300 rounded px-2 py-1 outline-none">
          <option>10条/页</option>
        </select>
        <div className="flex gap-1">
          <button className="px-2 py-1 border border-gray-200 rounded hover:bg-gray-50 text-gray-400">
            {"<"}
          </button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded">
            1
          </button>
          <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">
            2
          </button>
          <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">
            3
          </button>
          <span className="px-2 py-1">...</span>
          <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">
            45
          </button>
          <button className="px-2 py-1 border border-gray-200 rounded hover:bg-gray-50">
            {">"}
          </button>
        </div>
        <div className="flex items-center gap-1">
          前往{" "}
          <input
            type="text"
            className="w-10 border border-gray-300 rounded px-1 py-1 text-center outline-none"
            defaultValue="1"
          />{" "}
          页
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 7. 主页面组合 (Layout)
// ==========================================
export default function App() {
  return (
    <div className="flex flex-col h-screen bg-[#f4f7fb] font-sans text-gray-800">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6 relative">
          <div className="pointer-events-none fixed inset-0 z-0 flex flex-wrap opacity-[0.03] rotate-[-15deg] gap-32 justify-center items-center overflow-hidden">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="text-xl font-bold whitespace-nowrap">
                岳玫萱 188****1512
                <br />
                2026-05-10 14:44:26
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-6 z-10">
            {/* 更换为可靠的公网图片占位符 */}
            <div className="flex-[2] bg-white rounded-lg shadow-sm border border-gray-100 p-5 flex flex-col min-h-[500px] relative overflow-hidden">
              <div className="flex items-center gap-6 mb-4 z-20 relative">
                <div className="flex gap-4 text-sm font-medium">
                  <span className="text-blue-600 border-b-2 border-blue-600 pb-1 cursor-pointer">
                    按时间段
                  </span>
                  <span className="text-gray-500 cursor-pointer">
                    按出账账期
                  </span>
                </div>
              </div>

              <div className="w-80 border border-gray-200 p-4 rounded-lg bg-white/95 absolute top-16 left-5 z-20 shadow-md">
                <div className="text-gray-700 font-medium mb-3">
                  场景运营数据总览
                </div>
                <div className="flex items-center gap-2 border border-gray-300 bg-white rounded px-3 py-2 text-sm mb-3">
                  <Calendar size={14} className="text-gray-400" />
                  <span className="text-gray-600">2026-01-01</span>
                  <span className="text-gray-400">-</span>
                  <span className="text-gray-600">2026-05-09</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white rounded py-2 text-sm hover:bg-blue-700 transition">
                    查询
                  </button>
                  <button className="w-20 bg-white border border-gray-300 text-gray-700 rounded py-2 text-sm hover:bg-gray-50 transition">
                    重置
                  </button>
                </div>
              </div>

              <div className="absolute bottom-10 left-10 z-20 flex flex-col">
                <div className="text-gray-600 text-sm font-medium mb-2">
                  要客客户覆盖率 高 45%
                </div>
                <div className="flex gap-2 h-24">
                  <div className="w-3 rounded-full bg-gradient-to-b from-[#1e88e5] to-[#e3f2fd]"></div>
                  <div className="flex flex-col justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-[1px] bg-gray-400"></div>45
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-[1px] bg-gray-400"></div>低 0
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-80 pt-10">
                <img
                  src="https://img.alicdn.com/tfs/TB1s2N2wKSSBuNjy0FlXXbBpVXa-1436-1036.png"
                  alt="Map"
                  className="w-[85%] h-auto object-contain opacity-60 mix-blend-multiply"
                />
              </div>
            </div>

            <div className="w-full lg:w-80 flex flex-col gap-4 z-10">
              <KpiCard title="连接用户数">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shrink-0">
                    <Monitor size={24} />
                  </div>
                  <div className="flex flex-col gap-1 text-sm">
                    <div className="flex justify-between w-full gap-4">
                      <span className="text-gray-600">新增用户数</span>
                      <span className="text-blue-600 font-medium">
                        11479个{" "}
                        <ArrowUp size={12} className="inline text-blue-600" />
                      </span>
                    </div>
                    <div className="flex justify-between w-full gap-4">
                      <span className="text-gray-600">26年累计新增</span>
                      <span className="text-blue-600 font-medium">
                        11479个{" "}
                        <ArrowUp size={12} className="inline text-blue-600" />
                      </span>
                    </div>
                  </div>
                </div>
              </KpiCard>
              <KpiCard title="客户覆盖">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4 bg-gray-50/50 p-2 rounded">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white shrink-0">
                      <Briefcase size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 mb-1">
                        客户覆盖数
                      </div>
                      <div className="flex items-end justify-between">
                        <span className="text-xl font-bold text-blue-600">
                          457
                        </span>
                        <span className="text-xs text-green-500 bg-green-50 px-1 rounded flex items-center">
                          年同比 1014.6% <ArrowUp size={10} />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-gray-50/50 p-2 rounded">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white shrink-0">
                      <ArrowUp size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 mb-1">
                        要客客户覆盖率
                      </div>
                      <div className="flex items-end justify-between">
                        <span className="text-xl font-bold text-blue-600">
                          9.3%
                        </span>
                        <span className="text-xs text-green-500 bg-green-50 px-1 rounded flex items-center">
                          年同比 933.3% <ArrowUp size={10} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </KpiCard>
              <KpiCard title="目标">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white shrink-0">
                      <Monitor size={14} />
                    </div>
                    <div className="flex-1 text-sm">
                      <div className="text-gray-700 font-medium mb-1">
                        整体方案收入
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>
                          目标值 <span className="text-blue-600">3000万元</span>
                        </span>
                        <span>
                          到达值{" "}
                          <span className="text-blue-600">2678.44万元</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white shrink-0">
                      <Layout size={14} />
                    </div>
                    <div className="flex-1 text-sm">
                      <div className="text-gray-700 font-medium mb-1">
                        新增用户数
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>
                          目标值 <span className="text-blue-600">3万路</span>
                        </span>
                        <span>
                          到达值{" "}
                          <span className="text-blue-600">1.1824万路</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white shrink-0">
                      <Map size={14} />
                    </div>
                    <div className="flex-1 text-sm">
                      <div className="text-gray-700 font-medium mb-1">
                        省级总队覆盖率
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>
                          目标值 <span className="text-blue-600">50%</span>
                        </span>
                        <span>
                          到达值 <span className="text-blue-600">26.2%</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </KpiCard>

              <KpiCard title="欠费情况">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4 bg-orange-50/50 p-2 rounded">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white shrink-0">
                      <AlertCircle size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 mb-1">
                        新增欠费金额
                      </div>
                      <div className="flex items-end justify-between">
                        <span className="text-xl font-bold text-orange-600">
                          1,284,500.00 <span className="text-sm">元</span>
                        </span>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-[10px] text-red-500 bg-red-50 px-1 rounded flex items-center">
                            年同比 +5.2% <ArrowUp size={8} />
                          </span>
                          <span className="text-[10px] text-green-500 bg-green-50 px-1 rounded flex items-center">
                            月环比 -1.1% <ArrowDown size={8} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-red-50/50 p-2 rounded">
                    <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white shrink-0">
                      <History size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 mb-1">陈欠金额</div>
                      <div className="flex items-end justify-between">
                        <span className="text-xl font-bold text-red-600">
                          3,560,000.00 <span className="text-sm">元</span>
                        </span>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-[10px] text-red-500 bg-red-50 px-1 rounded flex items-center">
                            年同比 +8.4% <ArrowUp size={8} />
                          </span>
                          <span className="text-[10px] text-red-500 bg-red-50 px-1 rounded flex items-center">
                            月环比 +2.3% <ArrowUp size={8} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </KpiCard>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5 z-10 flex flex-col gap-6">
            <h2 className="text-base font-medium text-gray-800 border-l-4 border-blue-600 pl-3">
              运营指标分析
            </h2>
            <RechartsCard
              title="智慧消防新增用户数"
              data={chartData1}
              hasLine={false}
            />
            <RechartsCard
              title="智慧消防客户覆盖数"
              data={chartData2}
              hasLine={true}
            />
            <RechartsCard
              title="智慧消防要客客户覆盖率"
              data={chartData3}
              hasLine={true}
            />

            <div className="border-t border-dashed border-gray-200 pt-6 mt-2">
              <h2 className="text-base font-medium text-gray-800 border-l-4 border-orange-500 pl-3 mb-4">
                欠费指标分析
              </h2>
              <RechartsCard
                title="智慧消防新增欠费金额"
                data={chartDataDebt}
                hasLine={true}
                hasMomLine={true}
                barColor="#1e88e5"
                barName="金额(元)"
              />
            </div>
          </div>

          <div className="z-10 pb-10">
            <DataTable />
          </div>
        </main>
      </div>
    </div>
  );
}

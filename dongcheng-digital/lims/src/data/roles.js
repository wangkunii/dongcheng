export const roles = {
  admin: {
    name: '管理员',
    permissions: ['all'],
    sidebar: ['dashboard', 'business', 'resource', 'quality', 'office', 'profile', 'settings'],
    stats: [
      { icon: '📋', value: 12, label: '待评审合同', colorClass: 'stat-pink', path: '/business/contract' },
      { icon: '📦', value: 28, label: '待登记样品', colorClass: 'stat-green', path: '/business/sample' },
      { icon: '🔬', value: 15, label: '待分配检测', colorClass: 'stat-yellow', path: '/business/task' },
      { icon: '📝', value: 8, label: '待编制报告', colorClass: 'stat-blue', path: '/business/report' }
    ],
    tasks: [
      { id: 1, title: '合同评审 HT2026001 - 东成角磨机委托', assignee: '张三', time: '今天 14:00', status: '待处理', statusClass: 'status-current', tagType: 'danger', isCurrent: true },
      { id: 2, title: '样品登记 S20260023 - 电钻EMC测试', assignee: '李四', time: '今天 16:00', status: '待登记', statusClass: 'status-pending', tagType: 'warning', isCurrent: false },
      { id: 3, title: '任务分配 - 园林工具安规测试', assignee: '王五', time: '明天 09:00', status: '待分配', statusClass: 'status-pending', tagType: 'info', isCurrent: false },
      { id: 4, title: '报告审核 R20260015 - 空压机可靠性', assignee: '赵六', time: '明天 14:00', status: '待审核', statusClass: 'status-pending', tagType: 'info', isCurrent: false }
    ],
    suggestions: [
      { icon: '🚀', title: '优先处理紧急合同', description: '合同HT2026001距离截止时间仅剩2小时，请优先处理', path: '/business/contract' },
      { icon: '📊', title: '查看今日工作概览', description: '今日共有8项任务需要处理，预计完成时间约4小时', path: '/dashboard' },
      { icon: '🔔', title: '关注即将到期设备', description: '有3台设备校准即将到期，请安排校准计划', path: '/resource/device' }
    ],
    notifications: [
      { icon: '🔔', title: '合同HT2026001已到达评审节点', time: '5分钟前', read: false, path: '/business/contract' },
      { icon: '✅', title: '样品S20260020检测完成', time: '15分钟前', read: false, path: '/business/sample' },
      { icon: '⚠️', title: '设备GC-001校准提醒', time: '1小时前', read: true, path: '/resource/device' },
      { icon: '📝', title: '报告R20260012已签发', time: '2小时前', read: true, path: '/business/report' }
    ],
    quickActions: [
      { icon: '📋', label: '新建合同', bgColor: 'linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%)', path: '/business/contract' },
      { icon: '📦', label: '登记样品', bgColor: 'linear-gradient(135deg, #C8E6C9 0%, #B2DFDB 100%)', path: '/business/sample' },
      { icon: '👤', label: '分配任务', bgColor: 'linear-gradient(135deg, #FFECB3 0%, #FFE0B2 100%)', path: '/business/task' },
      { icon: '📝', label: '编制报告', bgColor: 'linear-gradient(135deg, #B5D8EB 0%, #C1E1FF 100%)', path: '/business/report' },
      { icon: '🔧', label: '设备维护', bgColor: 'linear-gradient(135deg, #E8D5E8 0%, #D4BDE6 100%)', path: '/resource/device' },
      { icon: '✅', label: '质量检查', bgColor: 'linear-gradient(135deg, #B2DFDB 0%, #80CBC4 100%)', path: '/quality/inner-audit' }
    ]
  },
  technician: {
    name: '实验员',
    permissions: ['sample', 'test', 'report'],
    sidebar: ['dashboard', 'business'],
    stats: [
      { icon: '🔬', value: 5, label: '待检测样品', colorClass: 'stat-green', path: '/business/test' },
      { icon: '📝', value: 3, label: '待完成记录', colorClass: 'stat-yellow', path: '/business/test' },
      { icon: '✅', value: 12, label: '本月已完成', colorClass: 'stat-blue', path: '/business/test' },
      { icon: '⚡', value: 98, label: '检测完成率(%)', colorClass: 'stat-pink', path: '/dashboard' }
    ],
    tasks: [
      { id: 1, title: '角磨机安规测试 - 温升测定', assignee: '我', time: '今天 14:00', status: '进行中', statusClass: 'status-current', tagType: 'danger', isCurrent: true },
      { id: 2, title: '电钻EMC测试 - 辐射骚扰', assignee: '我', time: '今天 16:00', status: '待开始', statusClass: 'status-pending', tagType: 'warning', isCurrent: false },
      { id: 3, title: '园林工具可靠性 - 振动测试', assignee: '我', time: '明天 09:00', status: '待开始', statusClass: 'status-pending', tagType: 'info', isCurrent: false },
      { id: 4, title: '家电产品报告编制', assignee: '我', time: '明天 14:00', status: '待开始', statusClass: 'status-pending', tagType: 'info', isCurrent: false }
    ],
    suggestions: [
      { icon: '🔬', title: '当前检测任务', description: '建议先完成角磨机温升测试，这是优先度最高的任务', path: '/business/test' },
      { icon: '⏰', title: '注意检测时限', description: '今日共有3个样品需要完成检测，预计耗时3小时', path: '/business/test' },
      { icon: '📝', title: '及时填写记录', description: '有2份原始记录需要及时填写', path: '/business/test' }
    ],
    notifications: [
      { icon: '🔔', title: '新样品已分配给您', time: '5分钟前', read: false, path: '/business/test' },
      { icon: '✅', title: '上次检测数据已审核通过', time: '15分钟前', read: false, path: '/business/audit' },
      { icon: '⚠️', title: '请及时填写原始记录', time: '1小时前', read: true, path: '/business/test' },
      { icon: '📢', title: '明日检测任务已安排', time: '2小时前', read: true, path: '/business/task' }
    ],
    quickActions: [
      { icon: '🔬', label: '开始检测', bgColor: 'linear-gradient(135deg, #C8E6C9 0%, #B2DFDB 100%)', path: '/business/test' },
      { icon: '📝', label: '填写记录', bgColor: 'linear-gradient(135deg, #FFECB3 0%, #FFE0B2 100%)', path: '/business/test' },
      { icon: '📊', label: '查看结果', bgColor: 'linear-gradient(135deg, #B5D8EB 0%, #C1E1FF 100%)', path: '/business/audit' },
      { icon: '✅', label: '提交报告', bgColor: 'linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%)', path: '/business/report' }
    ]
  },
  engineer: {
    name: '工程师',
    permissions: ['test', 'audit', 'device', 'report'],
    sidebar: ['dashboard', 'business', 'resource'],
    stats: [
      { icon: '✅', value: 8, label: '待审核报告', colorClass: 'stat-pink', path: '/business/audit' },
      { icon: '🔧', value: 3, label: '待维护设备', colorClass: 'stat-yellow', path: '/resource/device' },
      { icon: '📊', value: 95, label: '审核通过率(%)', colorClass: 'stat-green', path: '/business/audit' },
      { icon: '⚡', value: 25, label: '本月审核数', colorClass: 'stat-blue', path: '/business/audit' }
    ],
    tasks: [
      { id: 1, title: '报告审核 R20260015 - 东成电动工具', assignee: '我', time: '今天 14:00', status: '待审核', statusClass: 'status-current', tagType: 'danger', isCurrent: true },
      { id: 2, title: '设备校准计划制定', assignee: '我', time: '今天 16:00', status: '待处理', statusClass: 'status-pending', tagType: 'warning', isCurrent: false },
      { id: 3, title: '方法验证报告审核', assignee: '我', time: '明天 09:00', status: '待审核', statusClass: 'status-pending', tagType: 'info', isCurrent: false },
      { id: 4, title: '仪器期间核查', assignee: '我', time: '明天 14:00', status: '待处理', statusClass: 'status-pending', tagType: 'info', isCurrent: false }
    ],
    suggestions: [
      { icon: '✅', title: '优先审核报告', description: '报告R20260015需要尽快审核，客户在等待', path: '/business/audit' },
      { icon: '🔧', title: '设备维护提醒', description: '有3台设备需要进行维护保养', path: '/resource/device' },
      { icon: '📊', title: '审核统计', description: '本月已审核25份报告，通过率95%', path: '/business/audit' }
    ],
    notifications: [
      { icon: '🔔', title: '新报告等待审核', time: '5分钟前', read: false, path: '/business/audit' },
      { icon: '✅', title: '设备维护计划已更新', time: '15分钟前', read: false, path: '/resource/device' },
      { icon: '⚠️', title: 'GC-MS校准到期提醒', time: '1小时前', read: true, path: '/resource/device' },
      { icon: '📢', title: '审核标准更新通知', time: '2小时前', read: true, path: '/business/audit' }
    ],
    quickActions: [
      { icon: '✅', label: '审核报告', bgColor: 'linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%)', path: '/business/audit' },
      { icon: '🔧', label: '设备管理', bgColor: 'linear-gradient(135deg, #E8D5E8 0%, #D4BDE6 100%)', path: '/resource/device' },
      { icon: '📊', label: '数据分析', bgColor: 'linear-gradient(135deg, #B5D8EB 0%, #C1E1FF 100%)', path: '/dashboard' },
      { icon: '⚡', label: '快速审核', bgColor: 'linear-gradient(135deg, #C8E6C9 0%, #B2DFDB 100%)', path: '/business/audit' }
    ]
  },
  sectionChief: {
    name: '科长',
    permissions: ['contract', 'task', 'person', 'quality'],
    sidebar: ['dashboard', 'business', 'resource', 'quality'],
    stats: [
      { icon: '📋', value: 15, label: '待审批合同', colorClass: 'stat-pink', path: '/business/contract' },
      { icon: '🔬', label: '部门检测任务', value: 45, colorClass: 'stat-yellow', path: '/business/task' },
      { icon: '✅', value: 92, label: '任务完成率(%)', colorClass: 'stat-green', path: '/business/task' },
      { icon: '👥', value: 12, label: '部门人数', colorClass: 'stat-blue', path: '/resource/person' }
    ],
    tasks: [
      { id: 1, title: '合同审批 HT2026005 - 园林工具重大项目', assignee: '我', time: '今天 14:00', status: '待审批', statusClass: 'status-current', tagType: 'danger', isCurrent: true },
      { id: 2, title: '部门任务分配 - 电动工具测试', assignee: '我', time: '今天 16:00', status: '待处理', statusClass: 'status-pending', tagType: 'warning', isCurrent: false },
      { id: 3, title: '员工绩效考核', assignee: '我', time: '明天 09:00', status: '待处理', statusClass: 'status-pending', tagType: 'info', isCurrent: false },
      { id: 4, title: '质量会议准备', assignee: '我', time: '明天 14:00', status: '待准备', statusClass: 'status-pending', tagType: 'info', isCurrent: false }
    ],
    suggestions: [
      { icon: '📋', title: '优先审批合同', description: 'HT2026005是重大项目合同，需要尽快审批', path: '/business/contract' },
      { icon: '👤', title: '任务分配', description: '本周有8个新任务需要分配给部门成员', path: '/business/task' },
      { icon: '📊', title: '部门绩效', description: '本月部门任务完成率92%，继续保持', path: '/resource/person' }
    ],
    notifications: [
      { icon: '🔔', title: '新合同需要审批', time: '5分钟前', read: false, path: '/business/contract' },
      { icon: '✅', title: '部门任务已完成85%', time: '15分钟前', read: false, path: '/business/task' },
      { icon: '⚠️', title: '员工请假申请', time: '1小时前', read: true, path: '/resource/person' },
      { icon: '📢', title: '下周质量会议通知', time: '2小时前', read: true, path: '/quality/inner-audit' }
    ],
    quickActions: [
      { icon: '📋', label: '审批合同', bgColor: 'linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%)', path: '/business/contract' },
      { icon: '👤', label: '分配任务', bgColor: 'linear-gradient(135deg, #FFECB3 0%, #FFE0B2 100%)', path: '/business/task' },
      { icon: '👥', label: '人员管理', bgColor: 'linear-gradient(135deg, #B5D8EB 0%, #C1E1FF 100%)', path: '/resource/person' },
      { icon: '✅', label: '质量检查', bgColor: 'linear-gradient(135deg, #C8E6C9 0%, #B2DFDB 100%)', path: '/quality/inner-audit' }
    ]
  },
  manager: {
    name: '经理',
    permissions: ['all'],
    sidebar: ['dashboard', 'business', 'resource', 'quality', 'office'],
    stats: [
      { icon: '💰', value: '¥268万', label: '本月检测营收', colorClass: 'stat-green', path: '/dashboard' },
      { icon: '📋', value: 156, label: '本月检测订单', colorClass: 'stat-pink', path: '/business/contract' },
      { icon: '✅', value: 96, label: '客户满意度(%)', colorClass: 'stat-blue', path: '/dashboard' },
      { icon: '📈', value: '+12%', label: '业务同比增长', colorClass: 'stat-yellow', path: '/dashboard' }
    ],
    tasks: [
      { id: 1, title: '季度检测经营分析报告', assignee: '我', time: '本周', status: '进行中', statusClass: 'status-current', tagType: 'danger', isCurrent: true },
      { id: 2, title: '客户回访计划 - 电动工具厂商', assignee: '我', time: '本周', status: '待安排', statusClass: 'status-pending', tagType: 'warning', isCurrent: false },
      { id: 3, title: '年度预算评审', assignee: '我', time: '下周', status: '待准备', statusClass: 'status-pending', tagType: 'info', isCurrent: false },
      { id: 4, title: '管理层会议', assignee: '我', time: '下周一', status: '待参加', statusClass: 'status-pending', tagType: 'info', isCurrent: false }
    ],
    suggestions: [
      { icon: '📊', title: '检测业务数据分析', description: '本月检测营收268万，同比增长12%，继续保持良好势头', path: '/dashboard' },
      { icon: '👤', title: '客户维护', description: '有5个重要客户需要回访维护', path: '/office/mail' },
      { icon: '📈', title: '业务拓展', description: '建议关注新兴市场，开拓新业务领域', path: '/business/contract' }
    ],
    notifications: [
      { icon: '🔔', title: '本月经营数据已更新', time: '5分钟前', read: false, path: '/dashboard' },
      { icon: '✅', title: '客户满意度调查完成', time: '15分钟前', read: false, path: '/dashboard' },
      { icon: '⚠️', title: '重要客户拜访提醒', time: '1小时前', read: true, path: '/office/mail' },
      { icon: '📢', title: '行业动态更新', time: '2小时前', read: true, path: '/dashboard' }
    ],
    quickActions: [
      { icon: '📊', label: '经营分析', bgColor: 'linear-gradient(135deg, #C8E6C9 0%, #B2DFDB 100%)', path: '/dashboard' },
      { icon: '📋', label: '合同管理', bgColor: 'linear-gradient(135deg, #FFB5BA 0%, #E8D5E8 100%)', path: '/business/contract' },
      { icon: '👥', label: '团队管理', bgColor: 'linear-gradient(135deg, #B5D8EB 0%, #C1E1FF 100%)', path: '/resource/person' },
      { icon: '📈', label: '业务拓展', bgColor: 'linear-gradient(135deg, #FFECB3 0%, #FFE0B2 100%)', path: '/business/contract' },
      { icon: '✅', label: '质量监控', bgColor: 'linear-gradient(135deg, #E8D5E8 0%, #D4BDE6 100%)', path: '/quality/inner-audit' },
      { icon: '📧', label: '邮件中心', bgColor: 'linear-gradient(135deg, #B2DFDB 0%, #80CBC4 100%)', path: '/office/mail' }
    ]
  }
}

export const roleList = [
  { value: 'admin', label: '管理员' },
  { value: 'technician', label: '实验员' },
  { value: 'engineer', label: '工程师' },
  { value: 'sectionChief', label: '科长' },
  { value: 'manager', label: '经理' }
]
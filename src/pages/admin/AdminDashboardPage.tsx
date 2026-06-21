import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";

const modules = [
  "行业管理",
  "内容模板管理",
  "提示词管理",
  "图片模板管理",
  "同行案例库",
  "投稿审核",
  "用户/店铺查看"
];

export function AdminDashboardPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="后台总览"
        title="第一版后台直接做页面"
        description="你会高频上传案例、调提示词、审核投稿，所以后台不只用配置文件维护。"
      />
      <div className="three-column">
        {modules.map((module) => (
          <Panel title={module} description="后面补充新增、编辑、审核和版本备注。" key={module}>
            <div className="empty-box">待接入数据</div>
          </Panel>
        ))}
      </div>
    </div>
  );
}

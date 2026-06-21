import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import { StatusBadge } from "../../components/ui/StatusBadge";

export function AdminSubmissionsPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="投稿审核"
        title="大家都在发：官方精选 + 审核投稿"
        description="老板可以投稿，但必须审核后展示。不做私信，不展示联系方式。"
      />
      <Panel title="待审核队列" description="先把审核状态和匿名展示规则说明清楚。">
        <div className="table-like">
          <div>
            <strong>揭阳某咖啡店投稿</strong>
            <span><StatusBadge tone="amber">待审核</StatusBadge></span>
          </div>
          <div>
            <strong>匿名展示规则</strong>
            <span>只显示行业和城市，不展示电话、微信、详细地址</span>
          </div>
        </div>
      </Panel>
    </div>
  );
}

import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import { CHANNELS, CONTENT_TYPES, SUPPORT_INDUSTRIES } from "../../domain/productScope";

export function AdminPromptsPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="提示词管理"
        title="行业 + 渠道 + 内容类型"
        description="提示词粒度更细，便于把咖啡店、女装、童装打磨成不同表达。"
      />
      <Panel title="提示词矩阵" description="第一版先以矩阵形式检查模板覆盖。">
        <div className="table-like">
          {SUPPORT_INDUSTRIES.flatMap((industry) =>
            CHANNELS.flatMap((channel) =>
              CONTENT_TYPES.filter((type) => type.industryIds.includes(industry.id)).slice(0, 2).map((type) => (
                <div key={`${industry.id}-${channel.id}-${type.id}`}>
                  <strong>{industry.name} / {channel.name}</strong>
                  <span>{type.name} · 待编辑提示词</span>
                </div>
              ))
            )
          )}
        </div>
      </Panel>
    </div>
  );
}

import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";

export function AdminCasesPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="同行案例库"
        title="官方精选案例由你上传"
        description="保存行业、来源城市、内容类型、原图、原文案、拆解说明和可套用模板。"
      />
      <Panel title="案例字段" description="先固定字段，后续接上传和审核流程。">
        <div className="table-like">
          {["行业", "来源城市", "内容类型", "原始图片", "原始文案", "拆解说明", "可套用模板"].map((field) => (
            <div key={field}>
              <strong>{field}</strong>
              <span>待录入</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

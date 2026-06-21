import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import { IMAGE_TOOL_GROUPS } from "../../domain/productScope";

export function AdminTemplatesPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="图片模板"
        title="模板也是提示词和字段配置"
        description="模板可配置默认字段、风格描述、是否展示店名地址电话二维码。"
      />
      {IMAGE_TOOL_GROUPS.map((group) => (
        <Panel title={group.name} description={group.description} key={group.id}>
          <div className="table-like">
            {group.tools.map((tool) => (
              <div key={tool.id}>
                <strong>{tool.name}</strong>
                <span>{tool.modelMode === "template" ? "快速做图" : "AI 美化图片"}</span>
              </div>
            ))}
          </div>
        </Panel>
      ))}
    </div>
  );
}

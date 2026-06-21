import { ArrowRight, Store } from "lucide-react";
import { Link } from "react-router-dom";
import {
  HOME_ENTRY_POINTS,
  SUPPORT_INDUSTRIES
} from "../../domain/productScope";
import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import { StatusBadge } from "../../components/ui/StatusBadge";

export function HomePage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="商家端"
        title="先把老板每天要用的三件事做好"
        description="今天发什么、生成图文、图片变好看并列放在首页。保存行业和店名后，后面内容默认按行业推荐。"
        action={<StatusBadge tone="green">本地可用</StatusBadge>}
      />

      <section className="entry-grid">
        {HOME_ENTRY_POINTS.map((entry) => (
          <Link className="entry-card" to={entry.path} key={entry.id}>
            <span>{entry.title}</span>
            <p>{entry.description}</p>
            <ArrowRight size={18} />
          </Link>
        ))}
      </section>

      <div className="two-column">
        <Panel title="行业记忆" description="首次只填行业和店名，做图时再补地址、电话、二维码。">
          <div className="industry-list">
            {SUPPORT_INDUSTRIES.map((industry) => (
              <button className="select-row" type="button" key={industry.id}>
                <Store size={18} />
                <span>{industry.name}</span>
                <small>{industry.tone}</small>
              </button>
            ))}
          </div>
        </Panel>

        <Panel title="现在能做什么" description="先支持咖啡店、女装店、童装店的日常图文和宣传图草稿。">
          <div className="scope-list">
            <StatusBadge tone="blue">朋友圈图文</StatusBadge>
            <StatusBadge tone="blue">小红书图文</StatusBadge>
            <StatusBadge tone="blue">抖音图文</StatusBadge>
            <StatusBadge tone="amber">先做图文内容</StatusBadge>
            <StatusBadge tone="amber">先做宣传图草稿</StatusBadge>
            <StatusBadge tone="amber">文案先不看图片</StatusBadge>
          </div>
        </Panel>
      </div>
    </div>
  );
}

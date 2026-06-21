import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { apiClient } from "../../../services/api";
import type { InspirationCase } from "../../../services/api/types";
import { InspirationPage } from "../InspirationPage";

vi.mock("../../../services/api", () => ({
  apiClient: {
    listInspirationCases: vi.fn()
  }
}));

const listInspirationCasesMock = vi.mocked(apiClient.listInspirationCases);

function renderInspirationPage() {
  return render(
    <MemoryRouter>
      <InspirationPage />
    </MemoryRouter>
  );
}

describe("InspirationPage", () => {
  beforeEach(() => {
    listInspirationCasesMock.mockReset();
  });

  it("shows reusable case details and links to generation with recommended params", async () => {
    const cases: InspirationCase[] = [
      {
        id: "case-coffee-daily-1",
        title: "广州咖啡店常见玩法：把今日推荐讲成下午茶理由",
        industryId: "coffee",
        channelId: "rednote",
        contentTypeId: "daily-pick",
        city: "广州",
        sourceStyle: "广州咖啡店常见玩法",
        sourceType: "official",
        status: "published",
        learningPoint: "把一杯饮品放进上班族下午茶场景。",
        reusableDirection: "换成自己的主推饮品和价格，做一条今日推荐。",
        recommendedParams: {
          channelId: "rednote",
          contentTypeId: "daily-pick",
          quickInput: "参考下午茶场景，写一条今天主推冰拿铁的图文"
        },
        exampleCopy: "下午三点想喝点清爽的，可以试试今天这杯冰拿铁。",
        coverText: "下午茶就喝这杯",
        posterSuggestion: "适合转成产品宣传图，突出产品名和价格。"
      }
    ];
    listInspirationCasesMock.mockResolvedValueOnce(cases);

    renderInspirationPage();

    expect(await screen.findByText("广州咖啡店常见玩法：把今日推荐讲成下午茶理由")).toBeInTheDocument();
    expect(screen.getByText("学什么：把一杯饮品放进上班族下午茶场景。")).toBeInTheDocument();
    expect(screen.getByText("怎么套用：换成自己的主推饮品和价格，做一条今日推荐。")).toBeInTheDocument();
    expect(screen.getByText("封面字：下午茶就喝这杯")).toBeInTheDocument();
    expect(screen.getByText("做图建议：适合转成产品宣传图，突出产品名和价格。")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "照着生成我的版本" });
    expect(link).toHaveAttribute(
      "href",
      "/content?industry=coffee&channel=rednote&contentType=daily-pick&source=inspiration-copy&inspirationCase=case-coffee-daily-1&quickInput=%E5%8F%82%E8%80%83%E4%B8%8B%E5%8D%88%E8%8C%B6%E5%9C%BA%E6%99%AF%EF%BC%8C%E5%86%99%E4%B8%80%E6%9D%A1%E4%BB%8A%E5%A4%A9%E4%B8%BB%E6%8E%A8%E5%86%B0%E6%8B%BF%E9%93%81%E7%9A%84%E5%9B%BE%E6%96%87"
    );
  });

  it("keeps old local cases usable when recommended params are missing", async () => {
    const cases = [
      {
        id: "case-coffee-old",
        title: "广州咖啡店新品图文：把一杯拿铁讲成下午茶理由",
        industryId: "coffee",
        contentTypeId: "new-arrival",
        city: "广州",
        sourceStyle: "广州咖啡店常见玩法",
        sourceType: "official",
        status: "published"
      }
    ] as InspirationCase[];
    listInspirationCasesMock.mockResolvedValueOnce(cases);

    renderInspirationPage();

    expect(await screen.findByText("广州咖啡店新品图文：把一杯拿铁讲成下午茶理由")).toBeInTheDocument();
    expect(screen.getByText("学什么：看它怎么把日常产品讲成顾客听得懂的理由。")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "照着生成我的版本" });
    expect(link).toHaveAttribute(
      "href",
      "/content?industry=coffee&channel=moments&contentType=new-arrival&source=inspiration-copy&inspirationCase=case-coffee-old&quickInput=%E5%8F%82%E8%80%83%E8%BF%99%E4%B8%AA%E6%A1%88%E4%BE%8B%EF%BC%8C%E5%86%99%E4%B8%80%E6%9D%A1%E5%B9%BF%E5%B7%9E%E5%92%96%E5%95%A1%E5%BA%97%E6%96%B0%E5%93%81%E5%9B%BE%E6%96%87%EF%BC%9A%E6%8A%8A%E4%B8%80%E6%9D%AF%E6%8B%BF%E9%93%81%E8%AE%B2%E6%88%90%E4%B8%8B%E5%8D%88%E8%8C%B6%E7%90%86%E7%94%B1"
    );
  });
});

import { useEffect, useState } from "react";
import { Field } from "../../components/ui/Field";
import { PageHeader } from "../../components/ui/PageHeader";
import { Panel } from "../../components/ui/Panel";
import { SUPPORT_INDUSTRIES, type IndustryId } from "../../domain/productScope";
import { apiClient } from "../../services/api";
import type { MerchantProfile } from "../../services/api/types";

const DEFAULT_PROFILE: MerchantProfile = {
  storeName: "未命名小店",
  industryId: "coffee"
};

const PROFILE_UPDATED_EVENT = "merchant-profile-updated";

type ProfileStatus =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "saving" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ProfilePage() {
  const [profile, setProfile] = useState<MerchantProfile>(DEFAULT_PROFILE);
  const [status, setStatus] = useState<ProfileStatus>({ type: "loading" });

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        const savedProfile = await apiClient.getMerchantProfile();
        if (isMounted) {
          setProfile(savedProfile ?? DEFAULT_PROFILE);
          setStatus({ type: "idle" });
        }
      } catch (error) {
        if (isMounted) {
          setStatus({
            type: "error",
            message: error instanceof Error ? error.message : "暂时读不到店铺资料。"
          });
        }
      }
    }

    void loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleSave() {
    setStatus({ type: "saving" });
    try {
      const savedProfile = await apiClient.saveMerchantProfile(cleanProfile(profile));
      setProfile(savedProfile);
      window.dispatchEvent(
        new CustomEvent<MerchantProfile>(PROFILE_UPDATED_EVENT, {
          detail: savedProfile
        })
      );
      setStatus({
        type: "success",
        message: "已保存，后面会按这个行业推荐内容。"
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "保存失败，请稍后再试。"
      });
    }
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="店铺资料"
        title="先记住行业和店名"
        description="第一次只要填这两项；做海报、菜单图、宣传图时，再补地址、电话、微信等信息。"
      />

      {status.type === "error" ? <p className="status-line error">{status.message}</p> : null}
      {status.type === "success" ? <p className="status-line success">{status.message}</p> : null}

      <div className="two-column">
        <Panel title="首次资料" description="保存后，今日推荐和生成页会优先按这个行业来。">
          <div className="form-grid one">
            <Field label="店名">
              <input
                value={profile.storeName}
                onChange={(event) =>
                  setProfile((current) => ({
                    ...current,
                    storeName: event.target.value
                  }))
                }
              />
            </Field>
            <Field label="行业">
              <select
                value={profile.industryId}
                onChange={(event) =>
                  setProfile((current) => ({
                    ...current,
                    industryId: event.target.value as IndustryId
                  }))
                }
              >
                {SUPPORT_INDUSTRIES.map((industry) => (
                  <option value={industry.id} key={industry.id}>{industry.name}</option>
                ))}
              </select>
            </Field>
            <button
              className="primary-button"
              disabled={status.type === "loading" || status.type === "saving"}
              type="button"
              onClick={handleSave}
            >
              {status.type === "saving" ? "保存中" : "保存店铺资料"}
            </button>
          </div>
        </Panel>

        <Panel title="海报资料" description="这些信息不是必填，做宣传图时按模板勾选展示。">
          <div className="form-grid one">
            <ProfileTextField
              label="地址"
              placeholder="例如：榕城区某某路"
              value={profile.address ?? ""}
              onChange={(address) => setProfile((current) => ({ ...current, address }))}
            />
            <ProfileTextField
              label="电话"
              placeholder="门店电话"
              value={profile.phone ?? ""}
              onChange={(phone) => setProfile((current) => ({ ...current, phone }))}
            />
            <ProfileTextField
              label="微信号"
              placeholder="微信号或客服号"
              value={profile.wechatId ?? ""}
              onChange={(wechatId) => setProfile((current) => ({ ...current, wechatId }))}
            />
            <ProfileTextField
              label="营业时间"
              placeholder="例如：10:00-22:00"
              value={profile.businessHours ?? ""}
              onChange={(businessHours) =>
                setProfile((current) => ({ ...current, businessHours }))
              }
            />
            <ProfileTextField
              label="附近地标"
              placeholder="例如：近某商场"
              value={profile.landmark ?? ""}
              onChange={(landmark) => setProfile((current) => ({ ...current, landmark }))}
            />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function ProfileTextField({
  label,
  placeholder,
  value,
  onChange
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange(value: string): void;
}) {
  return (
    <Field label={label}>
      <input
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}

function cleanProfile(profile: MerchantProfile): MerchantProfile {
  return Object.fromEntries(
    Object.entries(profile).filter(([, value]) => value !== "")
  ) as MerchantProfile;
}

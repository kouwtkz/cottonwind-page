import type { Route } from "./+types/contact";
import { SetMetaDefault, type SetRootProps } from "~/components/utils/SetMeta";
import { getDataFromMatches } from "~/components/utils/RoutesUtils";
import { useEnv } from "~/components/state/EnvState";

export function meta({ matches }: Route.MetaArgs) {
  return SetMetaDefault({
    ...getDataFromMatches(matches)?.data,
    title: "れんらく",
    description: "連絡用のページ",
  });
}

export default function Page() {
  return <></>;
}

export function FormLink() {
  const env = useEnv()[0];
  return (
    <h3>
      <a href={env?.CONTACT_LINK} target="contact">＞＞ おといあわせはこちら ＜＜</a>
    </h3>
  );
}

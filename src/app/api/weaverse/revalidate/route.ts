import {
  createWeaverseNextRevalidateHandler,
  createWeaverseNextServerClient,
} from "@weaverse/hydrogen/next/server";
import { buildSdkEnv } from "@/lib/weaverse/env";
import { buildRequestContext } from "@/lib/weaverse/request-info";
import { weaverseProjectId } from "@/lib/weaverse/server";
import { WEAVERSE_SERVER_COMPONENTS } from "@/lib/weaverse/server-components";
import { themeSchema } from "@/lib/weaverse/theme-schema";

export const { POST } = createWeaverseNextRevalidateHandler({
  getClient(request, requestContext) {
    let projectId = weaverseProjectId();
    if (!projectId) throw new Error("Weaverse project is not configured.");

    return createWeaverseNextServerClient({
      projectId,
      env: buildSdkEnv(process.env),
      components: WEAVERSE_SERVER_COMPONENTS,
      themeSchema,
      requestContext:
        requestContext ??
        buildRequestContext({
          headers: request.headers,
          pathname: "/",
          type: "INDEX",
        }),
    });
  },
});

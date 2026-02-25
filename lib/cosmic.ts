import { createBucketClient } from "@cosmicjs/sdk";
import type { AppSettings, JobRole } from "@/types";

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string
});

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === "object" && error !== null && "status" in error;
}

export async function getJobRoles(): Promise<JobRole[]> {
  try {
    const response = await cosmic.objects
      .find({ type: "job-roles" })
      .props(["id", "title", "slug", "metadata"])
      .depth(1);

    return response.objects as JobRole[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error("Failed to fetch job roles");
  }
}

export async function getAppSettings(): Promise<AppSettings | null> {
  try {
    const response = await cosmic.objects
      .find({ type: "app-settings" })
      .props(["id", "title", "slug", "metadata"])
      .depth(1);

    const settings = response.objects[0] as AppSettings | undefined;
    return settings || null;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error("Failed to fetch app settings");
  }
}
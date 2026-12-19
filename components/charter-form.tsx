import DownloadForm from "@/components/download-form";

export const CHARTER_PDF = "/downloads/ai-chief-of-staff-charter.pdf";

// Email-gated download for the free AI Chief of Staff Charter.
export default function CharterForm({ position }: { position: string }) {
  return (
    <DownloadForm
      source="charter"
      file={CHARTER_PDF}
      buttonLabel="Get the free charter"
      downloadLabel="Download the charter"
      successTitle="It's yours."
      successBody="Print it or fill it in on a tablet. Fifteen minutes with this page saves weeks of rework later."
      position={position}
    />
  );
}

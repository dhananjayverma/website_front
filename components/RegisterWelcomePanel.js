import AuthSectionPanel from "@/components/AuthSectionPanel";

export default function RegisterWelcomePanel() {
  return (
    <AuthSectionPanel
      heading="HI , WELCOME"
      description={["Register to continue using the", "services by craftedby.ai"]}
      prompt="Already have an account?"
      ctaLabel="LOGIN"
      ctaHref="/"
    />
  );
}

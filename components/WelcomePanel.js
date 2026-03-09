import AuthSectionPanel from "@/components/AuthSectionPanel";

export default function WelcomePanel() {
  return (
    <AuthSectionPanel
      heading="WELCOME BACK"
      description={["Login to continue your journey", "with craftedby.ai"]}
      prompt="Dont have an account?"
      ctaLabel="REGISTER"
      ctaHref="/register"
    />
  );
}

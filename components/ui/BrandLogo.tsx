import type { ReactNode } from "react";

// Local SVGs from SVG Logos (gilbarbara), Devicon, Dashboard Icons,
// Nango's integration catalogue and OceanBase Design (Power BI).
const brands = new Map<string, string>([
  ["abap", "sap"],
  ["adaptive planning", "workday-oauth"],
  ["airflow", "apacheairflow"],
  ["amazon bedrock", "aws"],
  ["android", "android"],
  ["angular", "angular-icon"],
  ["ansible", "ansible"],
  ["apex", "salesforce"],
  ["appium", "appium"],
  ["argo cd", "argocd"],
  ["aws", "aws"],
  ["aws lambda", "aws-lambda"],
  ["azure", "microsoft-azure"],
  ["bigquery", "google-cloud"],
  ["browserstack", "browserstack"],
  ["chatgpt", "openai-icon"],
  ["cloud run", "google-cloud"],
  ["cmdb", "servicenow-jwt"],
  ["cucumber", "cucumber"],
  ["cypress", "cypressio"],
  ["dart", "dart"],
  ["databricks", "databricks-icon"],
  ["django", "django-icon"],
  ["docker", "docker-icon"],
  ["dynamics 365", "microsoft-icon"],
  ["entra id", "microsoft-icon"],
  ["experience cloud", "salesforce"],
  ["fastapi", "fastapi"],
  ["fiori", "sap"],
  ["firebase", "firebase"],
  ["flow designer", "servicenow-jwt"],
  ["flutter", "flutter"],
  ["ga4", "google-analytics"],
  ["gcp", "google-cloud"],
  ["github", "github-icon"],
  ["github actions", "githubactions"],
  ["gitlab", "gitlab"],
  ["gliderecord", "servicenow-jwt"],
  ["go", "go"],
  ["google ads", "google-ads"],
  ["google analytics", "google-analytics"],
  ["google cloud", "google-cloud"],
  ["gradle", "gradle"],
  ["graphql", "graphql"],
  ["helm", "helm"],
  ["hibernate", "hibernate"],
  ["hrsd", "servicenow-jwt"],
  ["hubspot", "hubspot"],
  ["integrationhub", "servicenow-jwt"],
  ["itom", "servicenow-jwt"],
  ["itsm", "servicenow-jwt"],
  ["java", "java"],
  ["java & spring", "spring-icon"],
  ["javascript", "javascript"],
  ["jenkins", "jenkins"],
  ["jest", "jest"],
  ["jetpack compose", "android"],
  ["junit", "junit"],
  ["jvm", "java"],
  ["k6", "k6"],
  ["kafka", "kafka-icon"],
  ["keras", "keras"],
  ["kotlin", "kotlin"],
  ["kubeflow", "kubeflow"],
  ["kubernetes", "kubernetes"],
  ["laravel", "laravel"],
  ["linkedin", "linkedin-icon"],
  ["linux", "linux"],
  ["lwc", "salesforce"],
  ["marketing cloud", "salesforce"],
  ["maven", "maven"],
  ["meta ads", "meta-icon"],
  ["microsoft", "microsoft-icon"],
  ["mid server", "servicenow-jwt"],
  ["mongodb", "mongodb-icon"],
  ["nestjs", "nestjs"],
  ["next.js", "nextjs-icon"],
  ["node.js", "nodejs-icon"],
  ["nodejs", "nodejs-icon"],
  ["numpy", "numpy"],
  ["oci", "oracle"],
  ["oic", "oracle"],
  ["okta", "okta-icon"],
  ["omnistudio", "salesforce"],
  ["openai", "openai-icon"],
  ["opentelemetry", "opentelemetry"],
  ["oracle", "oracle"],
  ["otbi", "oracle"],
  ["pandas", "pandas"],
  ["pl/sql", "oracle"],
  ["playwright", "playwright"],
  ["postgresql", "postgresql"],
  ["postman", "postman"],
  ["power bi", "powerbi"],
  ["power platform", "microsoft-icon"],
  ["prism analytics", "workday-oauth"],
  ["pyspark", "apachespark"],
  ["python", "python"],
  ["pytorch", "pytorch-icon"],
  ["quarkus", "quarkus"],
  ["rabbitmq", "rabbitmq"],
  ["react", "react"],
  ["react native", "react"],
  ["redis", "redis"],
  ["redshift", "aws-redshift"],
  ["redux", "redux"],
  ["ruby on rails", "rails"],
  ["s/4hana", "sap"],
  ["sagemaker", "aws"],
  ["sales cloud", "salesforce"],
  ["salesforce", "salesforce"],
  ["sap", "sap"],
  ["scala", "scala"],
  ["scikit-learn", "scikitlearn"],
  ["selenium", "selenium"],
  ["service cloud", "salesforce"],
  ["service mapping", "servicenow-jwt"],
  ["servicenow", "servicenow-jwt"],
  ["snowflake", "snowflake-icon"],
  ["soql", "salesforce"],
  ["spark", "apachespark"],
  ["spring boot", "spring-icon"],
  ["spring security", "spring-icon"],
  ["storybook", "storybook"],
  ["successfactors", "sap"],
  ["svelte", "svelte"],
  ["swift", "swift"],
  ["swiftui", "swift"],
  ["tableau", "tableau-icon"],
  ["tailwind css", "tailwindcss"],
  ["tensorflow", "tensorflow"],
  ["terraform", "terraform-icon"],
  ["typescript", "typescript"],
  ["vertex ai", "google-cloud"],
  ["visualforce", "salesforce"],
  ["vite", "vitejs"],
  ["vue.js", "vue"],
  ["workday", "workday-oauth"],
  ["xcode", "xcode"],
  ["youtube", "youtube-icon"],
]);

// Match complete names before product families, e.g. JavaScript before Java.
function markFor(label: string) {
  const key = label.trim().toLowerCase();
  const exact = brands.get(key);
  if (exact) return exact;
  const family = key.split(/[ -]/)[0];
  if (/^(servicenow|salesforce|sap|workday|microsoft|oracle|linkedin|azure|aws|java|python|react|android|kotlin|gitlab|github|flutter|terraform|kubernetes|snowflake|databricks)$/.test(family)) {
    return brands.get(family);
  }
}

type Props = {
  label?: string;
  size?: number;
  badge?: boolean;
  gap?: number;
  children?: ReactNode;
};

export function BrandLogo({label, size = 20, badge = false, gap = 0, children}: Props) {
  const icon = label && markFor(label);
  if (!icon) return <>{children}</>;
  return (
    <img alt="" aria-hidden="true" src={`/brands/${icon}.svg`} width={size} height={size}
      loading="lazy" decoding="async"
      style={{
        display:"inline-block", verticalAlign:"middle", objectFit:"contain",
        width:size, height:size, flexShrink:0, position:"static",
        margin:0, marginInlineEnd:gap, boxSizing:"border-box",
        padding:badge ? Math.round(size * .14) : 0,
        background:badge ? "white" : "transparent",
        borderRadius:badge ? Math.round(size * .23) : 0
      }}
    />
  );
}

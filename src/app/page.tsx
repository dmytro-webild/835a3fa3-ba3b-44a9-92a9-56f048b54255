"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroOverlay from "@/components/sections/hero/HeroOverlay";
import FeatureCardNine from "@/components/sections/feature/FeatureCardNine";
import TextAbout from "@/components/sections/about/TextAbout";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import TeamCardTen from "@/components/sections/team/TeamCardTen";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Mail, Zap, Linkedin } from "lucide-react";

export default function Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="mediumLargeSizeMediumTitles"
      background="grid"
      cardStyle="solid"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Skills", id: "skills" },
            { name: "Pipeline", id: "pipeline" },
            { name: "Projects", id: "projects" },
            { name: "Contact", id: "contact" },
            { name: "GitHub", id: "https://github.com" }
          ]}
          brandName="Yogesh Sharma"
          bottomLeftText="DevOps Engineer"
          bottomRightText="Infrastructure Automation Specialist"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Yogesh Sharma"
          description="DevOps Engineer | Cloud Automation Specialist. Building scalable infrastructure, automated pipelines, and resilient cloud systems that power modern applications."
          tag="DevOps Control Center"
          tagIcon={Zap}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-dynamic-devops-control-center-dashboar-1773383127704-84e13961.png?_wi=1"
          imageAlt="DevOps control center dashboard with live infrastructure monitoring"
          showBlur={true}
          showDimOverlay={false}
          buttons={[
            { text: "View Projects", href: "#projects" },
            { text: "Download Resume", href: "https://example.com/resume" }
          ]}
        />
      </div>

      <div id="skills" data-section="skills">
        <FeatureCardNine
          title="DevOps Expertise"
          description="Production-grade infrastructure and automation technologies that power enterprise-scale applications."
          tag="Core Skills"
          showStepNumbers={true}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          buttons={[
            { text: "Explore All Skills", href: "#" },
            { text: "View Case Studies", href: "#architecture" }
          ]}
          features={[
            {
              id: 1,
              title: "Container Orchestration",              description: "Expert in Amazon EKS cluster management, production workloads with autoscaling, GitOps deployments with ArgoCD, and multi-cluster orchestration.",              buttons: [
                { text: "Explore Container Orchestration", href: "#" },
                { text: "Learn More", href: "#" }
              ],
              phoneOne: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-clean-professional-kubernetes-logo-ico-1773383126287-f2c4e3c6.png" },
              phoneTwo: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/an-aws-eks-elastic-kubernetes-service-cl-1773383127412-8f7acbda.png" }
            },
            {
              id: 2,
              title: "CI/CD Automation",              description: "Architecting complete CI/CD pipelines using GitHub Actions, Docker multi-stage builds, container registries, and zero-downtime deployments.",              buttons: [
                { text: "Explore CI/CD Automation", href: "#" },
                { text: "Learn More", href: "#" }
              ],
              phoneOne: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-ci-cd-pipeline-flow-diagram-showing-gi-1773383126736-6d0a68ea.png?_wi=1" },
              phoneTwo: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-complete-ci-cd-automation-system-diagr-1773383127683-8487fcec.png?_wi=1" }
            },
            {
              id: 3,
              title: "Infrastructure as Code",              description: "Building multi-cloud infrastructure with Terraform, managing AWS and OCI resources, VPN configurations, and infrastructure versioning with Git.",              buttons: [
                { text: "Explore Infrastructure as Code", href: "#" },
                { text: "Learn More", href: "#" }
              ],
              phoneOne: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-terraform-infrastructure-as-code-visua-1773383128091-2911d2d6.png?_wi=1" },
              phoneTwo: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-production-kubernetes-cluster-architec-1773383127641-39bfe185.png?_wi=1" }
            },
            {
              id: 4,
              title: "Observability & Monitoring",              description: "Implementing comprehensive monitoring stacks with Prometheus, Grafana dashboards, Loki log aggregation, and real-time alerting systems.",              buttons: [
                { text: "Explore Observability", href: "#" },
                { text: "Learn More", href: "#" }
              ],
              phoneOne: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-grafana-style-monitoring-dashboard-sho-1773383127137-a688f3a0.png" },
              phoneTwo: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/an-integrated-monitoring-stack-showing-p-1773383127750-63cb22af.png?_wi=1" }
            }
          ]}
        />
      </div>

      <div id="pipeline" data-section="pipeline">
        <TextAbout
          tag="DevOps Pipeline"
          title="Streamlined CI/CD Architecture: From Code Commit to Production Deployment"
          useInvertedBackground={false}
          buttons={[
            { text: "View Pipeline Diagram", href: "#" },
            { text: "Schedule Consultation", href: "https://linkedin.com" }
          ]}
        />
      </div>

      <div id="architecture" data-section="architecture">
        <ProductCardThree
          title="Architecture Projects"
          description="Real-world infrastructure systems showcasing advanced DevOps patterns, cloud architecture, and automation expertise."
          tag="Production Systems"
          products={[
            {
              id: "1",              name: "Kubernetes Production Cluster",              price: "EKS + Terraform",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-production-kubernetes-cluster-architec-1773383127641-39bfe185.png?_wi=2",              imageAlt: "Kubernetes production cluster with EKS, Terraform, Helm, and ArgoCD"
            },
            {
              id: "2",              name: "CI/CD Automation System",              price: "GitHub Actions + Docker",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-complete-ci-cd-automation-system-diagr-1773383127683-8487fcec.png?_wi=2",              imageAlt: "Complete CI/CD pipeline with GitHub Actions, Docker, and zero-downtime deployment"
            },
            {
              id: "3",              name: "Monitoring & Observability Stack",              price: "Prometheus + Grafana + Loki",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/an-integrated-monitoring-stack-showing-p-1773383127750-63cb22af.png?_wi=2",              imageAlt: "Integrated monitoring stack with Prometheus, Grafana dashboards, and Loki log aggregation"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="toolstack" data-section="toolstack">
        <MetricCardFourteen
          title="DevOps Technology Stack: Infrastructure, Automation, and Observability"
          tag="Tech Stack"
          metrics={[
            { id: "1", value: "AWS", description: "EKS, EC2, RDS, VPC, IAM, ECR, S3, CloudWatch" },
            { id: "2", value: "Container", description: "Docker, Kubernetes, Helm, ArgoCD, containerd" },
            { id: "3", value: "CI/CD", description: "GitHub Actions, GitLab CI, Jenkins, Docker Registry" },
            { id: "4", value: "Monitoring", description: "Prometheus, Grafana, Loki, Alert Manager" }
          ]}
          metricsAnimation="none"
          useInvertedBackground={false}
        />
      </div>

      <div id="projects" data-section="projects">
        <TeamCardTen
          title="Key Infrastructure Projects & Achievements"
          tag="Featured Work"
          members={[
            {
              id: "1",              name: "Multi-Cloud VPN Infrastructure",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-terraform-infrastructure-as-code-visua-1773383128091-2911d2d6.png?_wi=2"
            },
            {
              id: "2",              name: "GitOps ArgoCD Deployments",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-ci-cd-pipeline-flow-diagram-showing-gi-1773383126736-6d0a68ea.png?_wi=2"
            },
            {
              id: "3",              name: "Cross-Cloud Automation",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-devops-technology-stack-diagram-showin-1773383127432-c2fe0367.png"
            }
          ]}
          membersAnimation="none"
          memberVariant="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="activity" data-section="activity">
        <SocialProofOne
          title="GitHub Contributions & Open Source"
          description="Active contributor to DevOps tools and infrastructure projects. Consistent commits and collaborative development across multiple repositories."
          tag="Active Development"
          names={[
            "Kubernetes Contrib",            "Terraform Modules",            "Helm Charts",            "CI/CD Automation",            "Infrastructure Tools",            "DevOps Patterns",            "Cloud Automation"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Let's Connect"
          tagIcon={Mail}
          title="Ready to Transform Your Infrastructure?"
          description="Let's discuss how DevOps automation, cloud architecture, and infrastructure-as-code can accelerate your organization's digital transformation and operational excellence."
          buttons={[
            { text: "Get in Touch", href: "mailto:yogesh@example.com" },
            { text: "View GitHub", href: "https://github.com" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AsYlssVELw7D97dcMAyvKBPfBi/a-dynamic-devops-control-center-dashboar-1773383127704-84e13961.png?_wi=2"
          imageAlt="DevOps infrastructure control center"
          columns={[
            {
              title: "Navigation",              items: [
                { label: "Home", href: "#" },
                { label: "Skills", href: "#skills" },
                { label: "Projects", href: "#projects" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "GitHub", href: "https://github.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "Email", href: "mailto:yogesh@example.com" }
              ]
            },
            {
              title: "DevOps",              items: [
                { label: "Kubernetes", href: "#" },
                { label: "CI/CD", href: "#" },
                { label: "Terraform", href: "#" },
                { label: "Monitoring", href: "#" }
              ]
            }
          ]}
          logoText="Yogesh Sharma"
          copyrightText="© 2025 DevOps Infrastructure. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}

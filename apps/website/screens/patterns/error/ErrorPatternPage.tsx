import { DxcFlex, DxcParagraph } from "@dxc-technology/halstack-react";
import QuickNavContainer from "@/common/QuickNavContainer";
import DocFooter from "@/common/DocFooter";
// import Image from "@/common/Image";
import Example from "@/common/example/Example";
import errorExample from "./examples/error";

const sections = [
  {
    title: "Introduction",
    content: (
      <DxcParagraph>
        The accordion component is designed to present large amounts of content in a small space by leveraging
        progressive disclosure. It helps improve the user experience by breaking down information into manageable
        sections, allowing users to focus only on what they need.
      </DxcParagraph>
    ),
  },
  {
    title: "Example",
    content: <Example example={errorExample} />,
  },
];

const AccordionOverviewPage = () => (
  <DxcFlex direction="column" gap="4rem">
    <QuickNavContainer sections={sections} startHeadingLevel={2} />
    <DocFooter githubLink="https://github.com/dxc-technology/halstack-react/blob/master/apps/website/screens/components/accordion/overview/AccordionOverviewPage.tsx" />
  </DxcFlex>
);

export default AccordionOverviewPage;

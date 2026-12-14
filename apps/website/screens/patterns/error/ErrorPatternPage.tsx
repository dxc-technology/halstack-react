import { DxcFlex, DxcParagraph, DxcBulletedList, DxcTable, DxcHeading, DxcLink } from "@dxc-technology/halstack-react";
import QuickNavContainer from "@/common/QuickNavContainer";
import DocFooter from "@/common/DocFooter";
import Image from "@/common/Image";
import errorAnatomy from "./images/error_anatomy.png";
import errorExample from "./images/error_example.png";
import PageHeading from "@/common/PageHeading";
import Figure from "@/common/Figure";
import Link from "next/link";

const sections = [
  {
    title: "Overview",
    content: (
      <>
        <DxcParagraph>
          The error pages pattern provides a consistent way to communicate when users encounter an issue, cannot access
          a resource, or when a requested action cannot be completed.
        </DxcParagraph>
        <DxcParagraph>
          It uses clear messaging, visual indicators, and appropriate actions to help users understand what happened and
          determine what to do next.
        </DxcParagraph>
        <DxcParagraph>
          The pattern supports different error and empty-state scenarios while maintaining a consistent layout and user
          experience across Halstack products. It can use either an icon or an illustration depending on the context and
          severity of the situation.
        </DxcParagraph>
      </>
    ),
  },
  {
    title: "Anatomy",
    content: (
      <>
        <Image src={errorAnatomy} alt="Error page anatomy" />
        <DxcBulletedList type="number">
          <DxcBulletedList.Item>
            <strong>Back link (Optional):</strong> Allows users to navigate back to the previous page or location. It is
            positioned at the top of the content area and uses the Button Link component.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Icon / Illustration:</strong> Provides a visual representation of the current error or status. It
            can use a simple icon or a more descriptive illustration.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Title:</strong> Clearly communicates the issue or current state using a short and descriptive
            heading.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Subtitle</strong> <em>(Optional)</em>: Provides additional context about what happened, why the
            issue occurred, or what the user can expect.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Primary button:</strong> Offers the main action users can take to resolve the issue or continue
            their journey.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Container:</strong> Serves as the main wrapper that groups and organizes all elements of the error
            message pattern. It maintains the overall layout, spacing, and alignment within the available page area.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Secondary button</strong> <em>(Optional)</em>: Provides an alternative action when another option is
            available.
          </DxcBulletedList.Item>
        </DxcBulletedList>
      </>
    ),
  },
  {
    title: "When to use",
    content: (
      <>
        <DxcParagraph>Use the error message pattern when:</DxcParagraph>
        <DxcBulletedList>
          <DxcBulletedList.Item>A requested page or resource cannot be found.</DxcBulletedList.Item>
          <DxcBulletedList.Item>Users do not have permission to access a particular resource.</DxcBulletedList.Item>
          <DxcBulletedList.Item>
            An unexpected system error prevents an action from being completed.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>A service is temporarily unavailable or undergoing maintenance.</DxcBulletedList.Item>
          <DxcBulletedList.Item>
            Users need clear guidance on how to recover from an unsuccessful action.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            A page needs to communicate an empty state caused by an error or unavailable resource.
          </DxcBulletedList.Item>
        </DxcBulletedList>
      </>
    ),
  },
  {
    title: "When not to use",
    content: (
      <>
        <DxcParagraph>Do not use the error message pattern when:</DxcParagraph>
        <DxcBulletedList>
          <DxcBulletedList.Item>
            A simple inline validation message is sufficient to explain an issue with a specific form field.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            A small notification or toast is enough to communicate the result of an action.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            The page is intentionally empty and does not require an error or recovery message.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            A loading indicator is more appropriate because the system is still processing a request.
          </DxcBulletedList.Item>
        </DxcBulletedList>
      </>
    ),
  },
  {
    title: "Best practices",
    content: (
      <>
        <DxcHeading level={4} text="Providing clear error page messages" />
        <DxcParagraph>
          Use clear and straightforward language to explain what happened. Provide enough context to help users
          understand the issue without overwhelming them.
        </DxcParagraph>
        <DxcHeading level={4} text="Defining relevant actions" />
        <DxcParagraph>
          Provide a primary action that helps users recover from the error, such as retrying or requesting access. When
          needed, include a secondary action to offer an alternative, such as reporting an issue or returning to the
          home page.
        </DxcParagraph>
        <DxcHeading level={4} text="Supporting navigation" />
        <DxcParagraph>
          When available, provide a back button link to help users return to the previous page or location, following
          the application's navigation behavior.
        </DxcParagraph>
        <DxcHeading level={4} text="Using appropriate visuals" />
        <DxcParagraph>
          Choose an icon for simple error messages and an illustration when additional visual context is helpful.
        </DxcParagraph>
        <DxcHeading level={4} text="Maintaining consistency" />
        <DxcParagraph>
          Keep the layout, spacing, alignment, and hierarchy consistent across different error scenarios.
        </DxcParagraph>
        <DxcHeading level={4} text="Avoiding technical language" />
        <DxcParagraph>
          Do not expose internal system details or error codes unless they are useful to the user.
        </DxcParagraph>
      </>
    ),
  },
  {
    title: "Designing with error message",
    subSections: [
      {
        title: "Layout and placement",
        content: (
          <>
            <DxcBulletedList>
              <DxcBulletedList.Item>
                <strong>Container:</strong> Use a container to group and organize the error message elements within the
                available page area.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Content alignment:</strong> Center the main error content within the container.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Visual placement:</strong> Position the icon or illustration above the title to establish the
                visual hierarchy.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Text hierarchy:</strong> Place the title below the visual, followed by a subtitle that provides
                additional context.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Action placement:</strong> Position the primary and secondary buttons below the subtitle.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Back navigation:</strong> Position the button link at the top-left of the container to allow
                users to return to the previous page or location.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Spacing:</strong> Maintain consistent spacing between the visual, title, subtitle, and action
                buttons.
              </DxcBulletedList.Item>
            </DxcBulletedList>
            <Figure
              caption="The content should remain visually balanced and easy to scan, regardless of whether an icon or
              illustration is used."
            >
              <Image src={errorExample} alt="Error example" />
            </Figure>
          </>
        ),
      },
      {
        title: "Variants",
        content: (
          <>
            <DxcParagraph>
              The error message pattern supports four scenarios, each available in two visual treatments: Icon and
              Illustration.
            </DxcParagraph>
            <DxcBulletedList>
              <DxcBulletedList.Item>
                <strong>Permission error (403):</strong> Communicates that the user does not have the required
                permission to access a resource.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Server error (500):</strong> Indicates that something went wrong on the system's end and the
                request could not be completed.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Maintenance (503):</strong> Informs users that a service or application is temporarily
                unavailable due to maintenance or improvements.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Not found (404):</strong> Communicates that the requested page or resource cannot be found or
                may have been removed.
              </DxcBulletedList.Item>
            </DxcBulletedList>
          </>
        ),
      },
      {
        title: "Content",
        content: (
          <>
            <DxcParagraph>
              The content of the error message pattern should be clear, concise, and informative. Each element should
              communicate the issue and guide users toward the appropriate next action.
            </DxcParagraph>
            <DxcTable>
              <thead>
                <tr>
                  <th>Element</th>
                  <th>Content</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Back button</td>
                  <td>Back to where the user was before</td>
                </tr>
                <tr>
                  <td>Title</td>
                  <td>Something went wrong on our end</td>
                </tr>
                <tr>
                  <td>Subtitle</td>
                  <td>
                    We couldn&apos;t load the module. The error has been logged; you can retry in a few seconds or
                    report the problem.
                  </td>
                </tr>
                <tr>
                  <td>Primary button</td>
                  <td>Retry</td>
                </tr>
                <tr>
                  <td>Secondary button</td>
                  <td>Report issue</td>
                </tr>
              </tbody>
            </DxcTable>
          </>
        ),
      },
      {
        title: "Using component",
        content: (
          <>
            <DxcParagraph>
              The error message pattern combines existing Halstack components to create a consistent error and
              empty-state.
            </DxcParagraph>
            <DxcTable>
              <thead>
                <tr>
                  <th>Element</th>
                  <th>Component</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Container</td>
                  <td>Container</td>
                </tr>
                <tr>
                  <td>Icon</td>
                  <td>Avatar</td>
                </tr>
                <tr>
                  <td>Illustration</td>
                  <td>Image</td>
                </tr>
                <tr>
                  <td>Title</td>
                  <td>Heading</td>
                </tr>
                <tr>
                  <td>Subtitle</td>
                  <td>Heading</td>
                </tr>
                <tr>
                  <td>Primary action</td>
                  <td>Button (Primary)</td>
                </tr>
                <tr>
                  <td>Secondary action</td>
                  <td>Button (Secondary)</td>
                </tr>
                <tr>
                  <td>Back button</td>
                  <td>Button link (Tertiary)</td>
                </tr>
              </tbody>
            </DxcTable>
            <DxcParagraph>
              Use the appropriate component variants to maintain consistency with the Halstack Design System.
            </DxcParagraph>
          </>
        ),
      },
    ],
  },
  {
    title: "Related components",
    content: (
      <DxcBulletedList>
        <DxcBulletedList.Item>
          <Link href="/components/container" legacyBehavior passHref>
            <DxcLink newWindow>Container</DxcLink>
          </Link>
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          <Link href="/components/avatar" legacyBehavior passHref>
            <DxcLink newWindow>Avatar</DxcLink>
          </Link>
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          <Link href="/components/image" legacyBehavior passHref>
            <DxcLink newWindow>Image</DxcLink>
          </Link>
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          <Link href="/components/icon" legacyBehavior passHref>
            <DxcLink newWindow>Icon</DxcLink>
          </Link>
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          <Link href="/components/heading" legacyBehavior passHref>
            <DxcLink newWindow>Heading</DxcLink>
          </Link>
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          <Link href="/components/button" legacyBehavior passHref>
            <DxcLink newWindow>Button</DxcLink>
          </Link>
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          <Link href="/components/button-link" legacyBehavior passHref>
            <DxcLink newWindow>Button link</DxcLink>
          </Link>
        </DxcBulletedList.Item>
      </DxcBulletedList>
    ),
  },
  {
    title: "Example",
    content: (
      <iframe
        src="https://codesandbox.io/embed/jn9zzq?view=split&hidenavigation=1&editorsize=0&fontsize=12"
        style={{
          width: "100%",
          aspectRatio: "16/9",
          border: "0",
          borderRadius: "4px",
          overflow: "hidden",
          zoom: 0.5,
        }}
        title="Error pages pattern"
        sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
      />
    ),
  },
];

const ErrorPatternPage = () => (
  <DxcFlex direction="column" gap="4rem">
    <PageHeading>
      <DxcFlex direction="column" gap="var(--spacing-gap-xl)">
        <DxcHeading level={1} text="Error pages" />
      </DxcFlex>
    </PageHeading>
    <QuickNavContainer sections={sections} startHeadingLevel={2} />
    <DocFooter githubLink="https://github.com/dxc-technology/halstack-react/blob/master/apps/website/screens/patterns/error/ErrorPatternPage.tsx" />
  </DxcFlex>
);

export default ErrorPatternPage;

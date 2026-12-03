import { DxcBulletedList, DxcFlex, DxcHeading, DxcLink, DxcParagraph, DxcTable } from "@dxc-technology/halstack-react";
import QuickNavContainer from "@/common/QuickNavContainer";
import DocFooter from "@/common/DocFooter";
import Image from "@/common/Image";
import Link from "next/link";
import loginAnatomy from "./images/login_anatomy.png";
import loginPage from "./images/login_page.png";
import PageHeading from "@/common/PageHeading";

const sections = [
  {
    title: "Overview",
    content: (
      <>
        <DxcParagraph>
          The <strong>login pattern</strong> provides a reusable approach to authentication by combining components,
          interactions, and feedback mechanisms to create a consistent log in experience across Halstack products.
        </DxcParagraph>
        <DxcParagraph>
          It establishes recommendations for the structure, behavior, and accessibility of login interfaces while
          allowing flexibility to accommodate different product requirements and authentication methods.
        </DxcParagraph>
      </>
    ),
  },
  {
    title: "Anatomy",
    content: (
      <>
        <Image src={loginAnatomy} alt="Login anatomy" />
        <DxcBulletedList type="number">
          <DxcBulletedList.Item>
            <strong>Container:</strong> Groups and organizes the login elements within a defined area, keeping the form
            visually structured and easy to understand.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Brand/logo:</strong> Provides application identity and context, helping users recognize the
            application they are accessing.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Tile and subtitle:</strong> Introduces the login screen and provides context or instructions to
            guide users through the authentication process.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Primary action:</strong> Submits the login form and triggers the authentication process.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Text field:</strong> Collects user credentials, such as an email address or username, and provides
            appropriate input validation.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Password input:</strong> Allows users to enter their password securely, with an option to show or
            hide the entered value.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Forgot password:</strong> Provides a link to the password recovery process, allowing users to regain
            access to their account.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Remember me (Optional):</strong> Allows users to stay signed in on the device for future visits,
            depending on the application's management behavior.
          </DxcBulletedList.Item>
        </DxcBulletedList>
      </>
    ),
  },
  {
    title: "When to use",
    content: (
      <>
        <DxcParagraph>
          Use the login pattern when users need to authenticate before accessing an application or protected resources.
        </DxcParagraph>
        <DxcParagraph>This pattern is suitable for:</DxcParagraph>
        <DxcBulletedList>
          <DxcBulletedList.Item>
            Applications that require users to login using an existing account.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            Products that provide access to protected information or functionality.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            Applications that support account-based access and session management.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            Products that need a consistent authentication experience across different entry points.
          </DxcBulletedList.Item>
        </DxcBulletedList>
      </>
    ),
  },
  {
    title: "When not to use",
    content: (
      <DxcBulletedList>
        <DxcBulletedList.Item>
          Don't use the login pattern for publicly accessible pages or resources that do not require authentication.
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          Don't use it when users only need to identify themselves without accessing an authenticated account. Consider
          a simpler identification flow instead.
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          Don't use a login form as a substitute for account registration. Registration is a separate process with
          different requirements and interactions.
        </DxcBulletedList.Item>
        <DxcBulletedList.Item>
          Don't use the login form to collect information unrelated to authentication. Keep the initial interaction
          focused on accessing the application.
        </DxcBulletedList.Item>
      </DxcBulletedList>
    ),
  },
  {
    title: "Best practices",
    content: (
      <>
        <DxcHeading level={4} text="Keep the login form simple" />
        <DxcParagraph>
          Only request the information needed to authenticate the user. Avoid unnecessary fields or additional steps
          that could make the login process more difficult to complete.
        </DxcParagraph>
        <DxcHeading level={4} text="Use clear and recognizable labels" />
        <DxcParagraph>
          Provide descriptive labels for the username or email and password fields. Avoid relying only on placeholders,
          since they disappear when users enter information.
        </DxcParagraph>
        <DxcHeading level={4} text="Provide password visibility controls" />
        <DxcParagraph>
          Allow users to show or hide their password while entering it. This helps reduce typing errors, particularly
          when using complex passwords or smaller screens.
        </DxcParagraph>
        <DxcHeading level={4} text="Provide clear validation feedback" />
        <DxcParagraph>
          When required fields are missing or credentials cannot be validated, explain the issue clearly and indicate
          what users need to do next. Avoid messages that only communicate that something went wrong without providing
          useful guidance.
        </DxcParagraph>
        <DxcHeading level={4} text="Preserve user input when appropriate" />
        <DxcParagraph>
          When authentication fails, retain the previously entered username or email address so users do not need to
          enter it again. Password fields should be cleared when appropriate for security.
        </DxcParagraph>
        <DxcHeading level={4} text="Make password recovery easy to find" />
        <DxcParagraph>
          Place the Forgot Password link near the password field so users can easily find an alternative when they
          cannot access their account.
        </DxcParagraph>
        <DxcHeading level={4} text="Avoid exposing account information" />
        <DxcParagraph>
          Use appropriate error messages that do not reveal whether a particular email address or username exists in the
          system.
        </DxcParagraph>
        <DxcHeading level={4} text="Use remember me appropriately" />
        <DxcParagraph>
          Only provide this option when supported by the application's management behavior. Make sure its purpose is
          clear to users.
        </DxcParagraph>
      </>
    ),
  },
  {
    title: "Designing with login",
    content: <Image src={loginPage} alt="Login Page" />,
    subSections: [
      {
        title: "Layout and placement",
        content: (
          <>
            <DxcParagraph>
              The login pattern should present the authentication form in a clear and organized layout. The arrangement
              of elements should help users understand what information is required and how to proceed.
            </DxcParagraph>
            <DxcParagraph>Consider the following recommendations:</DxcParagraph>
            <DxcBulletedList>
              <DxcBulletedList.Item>
                <strong>Branding:</strong> Place the application logo or brand identity near the top of the form.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Heading:</strong> Use a clear title and supporting text to introduce the authentication process.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Credential fields:</strong> Position the username or email field before the password field.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Supporting actions:</strong> Place the Remember me option and Forgot password link near the
                password field.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Primary action:</strong> Position the login button after the form fields and supporting actions,
                making it easy to identify.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                <strong>Feedback:</strong> Display validation messages directly below the corresponding input fields to
                help users identify and correct errors.
              </DxcBulletedList.Item>
            </DxcBulletedList>
            <DxcParagraph>
              Keep the form visually balanced and maintain consistent spacing between elements.
            </DxcParagraph>
          </>
        ),
      },
    ],
  },
  {
    title: "Behaviors",
    subSections: [
      {
        title: "Entering credentials",
        content: (
          <DxcParagraph>
            Users enter their account information into the corresponding fields. The username or email field accepts the
            identifier required by the application, while the password field accepts the user's password.
          </DxcParagraph>
        ),
      },
      {
        title: "Password visibility",
        content: (
          <>
            <DxcParagraph>
              Users can toggle password visibility using the visibility control within the password field.
            </DxcParagraph>
            <DxcBulletedList>
              <DxcBulletedList.Item>When hidden, the password is displayed as bullet characters.</DxcBulletedList.Item>
              <DxcBulletedList.Item>
                When visible, the entered password is displayed as readable text.
              </DxcBulletedList.Item>
            </DxcBulletedList>
          </>
        ),
      },
      {
        title: "Submitting the form",
        content: (
          <>
            <DxcParagraph>
              Selecting the <strong>login</strong> button submits the entered credentials for authentication.
            </DxcParagraph>
            <DxcBulletedList>
              <DxcBulletedList.Item>
                The form checks whether the required fields have been completed.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                If required information is missing, the corresponding validation feedback is displayed.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                A loading state is displayed while the request is being processed.
              </DxcBulletedList.Item>
              <DxcBulletedList.Item>
                Users should not be able to submit the same request repeatedly while authentication is in progress.
              </DxcBulletedList.Item>
            </DxcBulletedList>
          </>
        ),
      },
      {
        title: "Handling unsuccessful authentication",
        content: (
          <>
            <DxcParagraph>
              When the submitted credentials cannot be authenticated, the corresponding input fields display error
              feedback to inform users that the entered information is incorrect.
            </DxcParagraph>
            <DxcParagraph>
              The feedback should clearly explain the issue and help users correct their credentials without restarting
              the entire login process.
            </DxcParagraph>
          </>
        ),
      },
      {
        title: "Remember me",
        content: (
          <>
            <DxcParagraph>
              When available, users can select <strong>remember me</strong> to maintain their signed-in session on the
              device according to the application's management behavior.
            </DxcParagraph>
            <DxcParagraph>
              The option should communicate its purpose clearly and should not imply that the user will remain signed in
              indefinitely.
            </DxcParagraph>
          </>
        ),
      },
      {
        title: "Forgot password",
        content: (
          <>
            <DxcParagraph>
              Selecting <strong>forgot password</strong> takes users to the password recovery flow.
            </DxcParagraph>
            <DxcParagraph>The recovery flow typically includes:</DxcParagraph>
            <DxcBulletedList>
              <DxcBulletedList.Item>Enter the registered email address.</DxcBulletedList.Item>
              <DxcBulletedList.Item>Submitting the password recovery request.</DxcBulletedList.Item>
              <DxcBulletedList.Item>Follow the password reset intructions provided in the email.</DxcBulletedList.Item>
              <DxcBulletedList.Item>
                Return to the Login screen after successfully resetting the password.
              </DxcBulletedList.Item>
            </DxcBulletedList>
          </>
        ),
      },
    ],
  },
  {
    title: "Content",
    content: (
      <>
        <DxcParagraph>
          Use clear and concise text throughout the login pattern to help users understand what information is required
          and what action they need to take.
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
              <td>Title</td>
              <td>Welcome back or log in</td>
            </tr>
            <tr>
              <td>Subtitle</td>
              <td>Provide a short instruction</td>
            </tr>
            <tr>
              <td>Field label</td>
              <td>Email address or username</td>
            </tr>
            <tr>
              <td>Password field</td>
              <td>Password</td>
            </tr>
            <tr>
              <td>Incorrect credentials</td>
              <td>The email address or password is incorrect.</td>
            </tr>
            <tr>
              <td>Action label</td>
              <td>Log in, send and back to log in</td>
            </tr>
          </tbody>
        </DxcTable>
      </>
    ),
  },
  {
    title: "Using components",
    content: (
      <>
        <DxcParagraph>
          The login pattern is built by combining existing Halstack components to create a consistent authentication
          experience.
        </DxcParagraph>
        <DxcParagraph>The following components may be used:</DxcParagraph>
        <DxcTable>
          <thead>
            <tr>
              <th>Component</th>
              <th>Usage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Container</td>
              <td>Groups the login form elements and establishes the overall structure.</td>
            </tr>
            <tr>
              <td>Text</td>
              <td>Displays the title, subtitle, labels, and supporting instructions.</td>
            </tr>
            <tr>
              <td>Text Input</td>
              <td>Collects the user's email address or username.</td>
            </tr>
            <tr>
              <td>Password Input</td>
              <td>Collects the user's password and provides password visibility controls.</td>
            </tr>
            <tr>
              <td>Button</td>
              <td>
                Provides the primary <strong>log in</strong> action.
              </td>
            </tr>
            <tr>
              <td>Checkbox</td>
              <td>
                Supports the <strong>remember me</strong> option.
              </td>
            </tr>
            <tr>
              <td>Link</td>
              <td>
                Provides access to the <strong>forgot password</strong> flow.
              </td>
            </tr>
            <tr>
              <td>Spinner</td>
              <td>Indicates that the authentication request is being processed.</td>
            </tr>
          </tbody>
        </DxcTable>
        <DxcParagraph>
          Use the appropriate component variants and sizes to maintain consistency with Halstack foundations and
          component guidelines.
        </DxcParagraph>
      </>
    ),
  },
  {
    title: "Accessibility",
    subSections: [
      {
        title: "Focus",
        content: (
          <DxcBulletedList type="number">
            <DxcBulletedList.Item>
              Halstack input components provide built-in focus indicators for interactive fields. No additional focus
              handling is required when using these components.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              Use the default tab order and avoid the <code>tabIndex</code> property unless there is a specific
              accessibility requirement.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              Pass validation errors to the corresponding input component so users can identify and correct invalid
              values.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              When users select <strong>forgot password</strong>, move focus appropriately to the recovery form.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              After password recovery, ensure the login screen provides a logical starting point for the next action.
            </DxcBulletedList.Item>
          </DxcBulletedList>
        ),
      },
      {
        title: "Keyboard navigation",
        content: (
          <DxcBulletedList>
            <DxcBulletedList.Item>
              <strong>Tab:</strong> Moves focus through the interactive elements in the form.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              <strong>Shift + Tab:</strong> Moves focus to the previous interactive element.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              <strong>Enter:</strong> Submits the form when the primary action is focused.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              <strong>Space:</strong> Toggles the <strong>remember me</strong> checkbox when focused.
            </DxcBulletedList.Item>
            <DxcBulletedList.Item>
              Password visibility can be toggled using its keyboard-accessible control.
            </DxcBulletedList.Item>
          </DxcBulletedList>
        ),
      },
      {
        title: "Tab order",
        content: (
          <>
            <DxcParagraph>
              Follow the default tab order to maintain a logical and predictable navigation sequence. Interactive
              elements should receive focus in the order they appear in the interface.
            </DxcParagraph>
            <DxcParagraph>
              Avoid modifying the natural tab sequence to ensure a consistent and predictable keyboard navigation
              experience.
            </DxcParagraph>
          </>
        ),
      },
    ],
  },
  {
    title: "Related components and patterns",
    content: (
      <>
        <DxcParagraph>Components:</DxcParagraph>
        <DxcBulletedList>
          <DxcBulletedList.Item>
            <Link href="/components/container" passHref legacyBehavior>
              <DxcLink>Container</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/heading" passHref legacyBehavior>
              <DxcLink>Heading</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/paragraph" passHref legacyBehavior>
              <DxcLink>Paragraph</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/text-input" passHref legacyBehavior>
              <DxcLink>Text input</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/password-input" passHref legacyBehavior>
              <DxcLink>Password input</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/button" passHref legacyBehavior>
              <DxcLink>Button</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/checkbox" passHref legacyBehavior>
              <DxcLink>Checkbox</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/link" passHref legacyBehavior>
              <DxcLink>Link</DxcLink>
            </Link>
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <Link href="/components/spinner" passHref legacyBehavior>
              <DxcLink>Spinner</DxcLink>
            </Link>
          </DxcBulletedList.Item>
        </DxcBulletedList>

        <DxcParagraph>Patterns:</DxcParagraph>
        <DxcBulletedList>
          <DxcBulletedList.Item>
            <strong>Forgot password:</strong> Supports users who need to recover access to their accounts.
          </DxcBulletedList.Item>
          <DxcBulletedList.Item>
            <strong>Form validation:</strong> Provides guidance and feedback when users submit incomplete or invalid
            information.
          </DxcBulletedList.Item>
        </DxcBulletedList>
      </>
    ),
  },
  {
    title: "Example",
    content: (
      <iframe
        src="https://codesandbox.io/embed/login-pattern-gdhvh2?view=split&hidenavigation=1&editorsize=0&fontsize=12"
        style={{
          width: "100%",
          aspectRatio: "16/9",
          border: "0",
          borderRadius: "4px",
          overflow: "hidden",
          zoom: 0.5,
        }}
        title="Login pattern"
        sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
      />
    ),
  },
];

const LoginPatternPage = () => (
  <DxcFlex direction="column" gap="4rem">
    <PageHeading>
      <DxcFlex direction="column" gap="var(--spacing-gap-xl)">
        <DxcHeading level={1} text="Login pattern" />
      </DxcFlex>
    </PageHeading>
    <QuickNavContainer sections={sections} startHeadingLevel={2} />
    <DocFooter githubLink="https://github.com/dxc-technology/halstack-react/blob/master/apps/website/screens/patterns/login/LoginPatternPage.tsx" />
  </DxcFlex>
);

export default LoginPatternPage;

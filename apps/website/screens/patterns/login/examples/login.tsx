import {
  DxcContainer,
  DxcInset,
  DxcFlex,
  DxcHeading,
  DxcParagraph,
  DxcTextInput,
  DxcPasswordInput,
  DxcCheckbox,
  DxcLink,
  DxcButton,
} from "@dxc-technology/halstack-react";
import { useState } from "react";

const code = `() => {
  return (
    <DxcInset space="var(--spacing-padding-xxl)">
      <DxcContainer width="fit-content" padding="var(--spacing-padding-xl)" background={{color: "white"}}>
        <form>
          <DxcFlex direction="column" alignItems="center" gap="var(--spacing-gap-l)">
            <DxcFlex direction="column" alignItems="center" gap="var(--spacing-gap-ml)">
              <DxcHeading level={4} text="Welcome back!" />
              <DxcParagraph>Log in to your account to continue</DxcParagraph>
              <DxcFlex direction="column" alignItems="center" gap="var(--spacing-gap-l)">
                <DxcFlex direction="column" alignItems="center" gap="var(--spacing-gap-m)">
                  <DxcTextInput label="Email" placeholder="email@dxc.com" />
                  <DxcPasswordInput label="Password" placeholder="Password" />
                </DxcFlex>
                <DxcFlex direction="column" alignItems="center" gap="var(--spacing-gap-ml)" alignSelf="stretch">
                  <DxcFlex justifyContent="space-between" alignItems="center" alignSelf="stretch">
                    <DxcCheckbox label="Remember me" />
                    <DxcLink href="#">Forgot your password?</DxcLink>
                  </DxcFlex>
                  <DxcButton label="Log in" type="submit" size={{width: "fillParent"}} />
                </DxcFlex>
              </DxcFlex>
            </DxcFlex>
          </DxcFlex>
        </form>
      </DxcContainer>
    </DxcInset>
  );
}`;

const scope = {
  DxcContainer,
  DxcInset,
  DxcFlex,
  DxcHeading,
  DxcParagraph,
  useState,
  DxcTextInput,
  DxcPasswordInput,
  DxcCheckbox,
  DxcLink,
  DxcButton,
};

export default { code, scope };

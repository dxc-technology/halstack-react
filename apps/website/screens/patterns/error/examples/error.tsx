import {
  DxcContainer,
  DxcInset,
  DxcFlex,
  DxcHeading,
  DxcTypography,
  DxcParagraph,
  DxcTextInput,
  DxcPasswordInput,
  DxcCheckbox,
  DxcLink,
  DxcButtonLink,
  DxcButton,
  DxcAvatar,
} from "@dxc-technology/halstack-react";
import { useState } from "react";

const code = `() => {
  return (
    <DxcInset space="var(--spacing-padding-xxl)">
        <DxcContainer height="500px" background={{color: "white"}}>
            <DxcFlex fullHeight direction="column" gap="var(--spacing-gap-xl)">
                <DxcLink icon="arrow_back" href="#">Back to where the user was before</DxcLink>

                <DxcFlex fullHeight direction="column" alignItems="center" justifyContent="center" gap="var(--spacing-gap-xxl)">
                    <DxcFlex direction="column" alignItems="center" gap="var(--spacing-gap-ml)"> 
                        <DxcAvatar icon="lock" size="xxlarge" shape="square" color="primary" />
                        <DxcTypography color="var(--color-fg-neutral-strong)">
                            ERROR 403
                        </DxcTypography>
                        <DxcHeading level={2} text="You do not have permission to view this" />
                        <DxcTypography textAlign="center" fontSize="var(--typography-body-l)" color="var(--color-fg-neutral-strong)">
                            Your current role doesn’t include access to <strong>Name of the Section.</strong>
                            <br/>Request access from your administration or whatever other action the user should do.
                        </DxcTypography>
                    </DxcFlex>  
                    <DxcFlex gap="var(--spacing-gap-ml)">
                      <DxcButton icon="live_help" label="Request Access" />
                      <DxcButtonLink href="/" label="Back to home" mode="secondary" />
                    </DxcFlex>
                </DxcFlex>
            </DxcFlex>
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
  DxcAvatar,
  DxcTypography,
  DxcButtonLink,
};

export default { code, scope };

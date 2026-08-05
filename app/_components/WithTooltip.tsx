import { Children, isValidElement, ReactNode } from "react";

interface WithTooltipProps {
    children: ReactNode;
    tooltip?: string;
    className?: string; // новый проп
}

export const WithTooltip = ({ children, tooltip, className = "" }: WithTooltipProps) => {
    let tooltipText = tooltip;

    if (!tooltipText) {
        const child = Children.toArray(children).find(isValidElement) as React.ReactElement<any> | undefined;
        if (child) {
            tooltipText = child.props["aria-label"] || child.props.title || "";
        }
    }

    const combinedClassName = `WithTooltip${className ? ` ${className}` : ""}`;

    return (
        <div className={combinedClassName} data-tooltip={tooltipText}>
            {children}
        </div>
    );
};
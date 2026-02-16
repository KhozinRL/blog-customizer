import { useEffect } from "react";


type UseOutsideClick = {
    isOpen: boolean;
    rootRef: React.RefObject<HTMLElement>;
    onClick: () => void;
};

export const useOutsideClick = ({
    isOpen,
    rootRef,
    onClick
}: UseOutsideClick) => {
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handleClick = (event: MouseEvent) => {
            const { target } = event;
            if (target instanceof Node && !rootRef.current?.contains(target)) {
                onClick?.();
            }
        };

        window.addEventListener('mousedown', handleClick);

        return () => {
            window.removeEventListener('mousedown', handleClick);
        };
    }, [isOpen, onClick, rootRef]);
}
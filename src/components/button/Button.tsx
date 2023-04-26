import { ButtonBase } from './ButtonBase';

export type Size = 'small' | 'medium' | 'big';
interface Props {
    size: Size;
    disabled: boolean;
    text: string;
    secondline?: string;
    onClick?: () => void;
}

export const Button = ({ size, disabled, text, secondline, onClick }: Props) => (
    <ButtonBase size={size} disabled={disabled} onClick={onClick}>
        <span
            className={`color-gradient-light tracking-[.05em] font-medium font-kanit-medium ${
                size === 'small'
                    ? 'text-xs'
                    : size === 'medium'
                    ? 'text-base'
                    : 'text-2xl tracking-[.15em]'
            }`}
        >
            {text}
        </span>
        <span
            className={`color-gradient-light tracking-[.05em] font-medium font-kanit-medium text-xs`}
        >
            {secondline ? <><br/>{secondline}</> : null}
        </span>


    </ButtonBase>
);

import { ReactNode } from "react";

type Props = {
    children: ReactNode
    warna: string
    ukuran: number
}

export const Judul = ({ children, warna, ukuran }: Props) => {
    return (
        <h1 className={`text-${ukuran}xl font-bold text-${warna}-800`}>{children}
        </h1>

    )
}    

export const Hahaheho = ({ children, warna, ukuran }: Props) => {
    return (
        <h1 className={`text-${ukuran}1xl font-bold text-${warna}-800`}>{children}
        </h1>

    )
}    
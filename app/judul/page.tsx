import {Hahaheho, Judul} from "@/component/judul";

export default function Page() {
    return (
        <div className="m-10">
            <Judul warna="blue" ukuran={3}>
                GOPI GANTENG
            </Judul>

            <Hahaheho warna="red" ukuran={5}>
                GOPI HEBAT
            </Hahaheho>
        </div>
    )
}


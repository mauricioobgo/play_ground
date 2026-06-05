interface IPrueba3<T> {
    data: T
}

interface IData<T> {
    name: string
    email: T
}
type conBool = IPrueba3<boolean>
type conString = IPrueba3<string>

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const x_prueba: conBool = { data: true }
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const y_prueba: conString = { data: "" }

type UserState = IPrueba3<IData<string>>

const yz_prueba: UserState = { data: { name: "", email: "" } }

yz_prueba.data.name = "Value"

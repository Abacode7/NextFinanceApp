import DarkModeToggle from "./dark-mode-toggle";

export default function PageHeader({className}){
    return (
        <div className={`${className} flex justify-between items-center`}>
            <div className="text-xl">
                Finance App
            </div>

            <div className="flex space-x-4 items-center">
                 <DarkModeToggle/>
                <div>User Account</div>
            </div>
        </div>
    )
}
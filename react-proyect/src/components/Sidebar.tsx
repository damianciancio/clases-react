export default function Sidebar() {

    function handleItemClick(item: string) {
        alert(`Hiciste click en el item ${item}`)
    }

    return (
        <aside id="sidebar-menu">
            <div className="card">
            <h2 className="subtitle">Lista desordenada</h2>
            <ul>
                <li onClick={() => handleItemClick("Item 1")}>Item 1</li>
                <li onClick={() => handleItemClick("Item 2")}>Item 2</li>
            </ul>
            </div>
            <div className="card">
            <h2 className="subtitle">Lista <i>ordenada</i></h2>
            <ol>
                <li>Item 1</li>
                <li>Item 2</li>
            </ol>
            </div>
        </aside>
    )
}
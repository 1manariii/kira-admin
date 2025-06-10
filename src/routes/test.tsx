import { lazy } from "react"

const LazyLayout = lazy(() => import('../shared/ui/layout/index3'))
const LazyFooter = lazy(() => import('../widgets/footer/index'))

const TestPage = () => {
    return (
        <div className="App">
            <LazyLayout />
            <main>
                test1
            </main>
            <LazyFooter />
        </div>
    )
}

export default TestPage
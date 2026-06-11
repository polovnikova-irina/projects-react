import {BrowserRouter, Routes, Route} from 'react-router-dom';

import {Task01_FocusInput} from './ref/Task01_FocusInput.jsx';
import {Task02_ScrollToBlock} from './ref/Task02_ScrollToBlock.jsx';
import {Task03_ReadInputValue} from './ref/Task03_ReadInputValue.jsx';
import {Task08_IgnoreRepeatedClick} from './ref/Task08_IgnoreRepeatedClick.jsx';
import {Task} from './useEffect/Task.jsx';
import {Counter} from './useEffect/Counter.jsx';
import RickAndMorty from './useEffect/RickAndMorty.jsx';
import Product from './class-components/product-cards/ ProductsPage.jsx';
import ProductDetailPageRoute from "./class-components/product-cards/ProductDetailPageRoute.jsx";
import Form from "./class-components/form/Form.jsx";
// import Component from "./custom-hooks/useBoolean/Component.jsx";
import Component from "./custom-hooks/useDefault/Component.jsx";
import Component1 from "./custom-hooks/useBoolean/Component.jsx";
import Component2 from "./custom-hooks/useDefault/Component.jsx";
import Component3 from "./custom-hooks/useEffectOnce/Component.jsx";
import Component4 from "./custom-hooks/usePrevious/Component.jsx";
import Component5 from "./custom-hooks/useStateWithReset/Component.jsx";
import Component6 from "./custom-hooks/useToggle/Component.jsx";
import Component7 from "./custom-hooks/useBreakpoint/Component.jsx";
import Component8 from "./custom-hooks/useClickOutside/Component.jsx";
import Component9 from "./custom-hooks/useCountdown/Component.jsx";
import Component10 from "./custom-hooks/useEventListener/Component.jsx";
import Component11 from "./custom-hooks/useKeyPress/Component.jsx";
import Component12 from "./custom-hooks/useMap/Component.jsx";
import Component13 from "./custom-hooks/useObject/Component.jsx";
import Component14 from "./custom-hooks/newStep/Component.jsx";
import Component15 from "./custom-hooks/useThrottle/Component.jsx";

function App() {
    return (
        <>
            {/*<Task01_FocusInput />*/}
            {/*<Task02_ScrollToBlock />*/}
            {/*<Task03_ReadInputValue />*/}
            {/*<Task08_IgnoreRepeatedClick />*/}

            {/*<Task />*/}
            {/*<Counter />*/}
            {/*<RickAndMorty />*/}

            {/*<Form/>*/}

            {/*<Component1 />*/}
            {/*<Component2/>*/}
            {/*<Component3 />*/}
            {/*<Component4 />*/}
            {/*<Component5 />*/}
            {/*<Component6 />*/}
            {/*<Component7 />*/}
            {/*<Component8 />*/}
            {/*<Component9 />*/}
            {/*<Component10 />*/}
            {/*<Component11 />*/}
            {/*<Component12 />*/}
            {/*<Component13 />*/}
            {/*<Component14 />*/}
            <Component15 />
        </>

        // <BrowserRouter>
        //     <Routes>
        //         <Route path='/' element={<Product />}  />
        //         <Route path='products/:id'  element={< ProductDetailPageRoute/>}/>
        //     </Routes>
        //
        // </BrowserRouter>
    );
}

export default App;

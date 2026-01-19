import { createContext, ReactNode, useReducer } from "react"
import {activityReducer, initialState, type ActivityActions, type ActivityState} from "../reducers/activity-reducer.ts"

//1 Definir que informacion va a tener el contexto
type ActivityContextProps = {
    state: ActivityState
    dispatch: React.Dispatch<ActivityActions>
}

//Crear el Contexto propiamente dicho
export const ActivityContext = createContext<ActivityContextProps>(null!)

//Definir el provider
type ActivityProviderProps = {
    children: ReactNode
}


export function ActivityProvider({children} : ActivityProviderProps) {
    const [state, dispatch] = useReducer(activityReducer, initialState)
    return (
        <ActivityContext.Provider 
            value={{
                state,
                dispatch
            }}
        >
            {children}
        </ActivityContext.Provider>
    )
}

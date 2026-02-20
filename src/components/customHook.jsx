import React from 'react' 
import { useFetch } from '../hooks/useFetch';
import { useCounter } from '../hooks/useCounter';
import { Loading } from './Loading';
import { Card } from './Card';

export const CustomHook = () => {

    const { counter, decrement, increment } = useCounter(0);

    const { data, hasError, isLoading } = useFetch(
        `https://api.sampleapis.com/simpsons/characters`
    );

    return (
        <>
            <h1>Fetch API de Simpsons</h1>
            <hr/>

            <h2>{data?.[counter]?.name}</h2>

            {isLoading ? <Loading/>
            : (
                data?.[counter] && 
                <Card 
                    id={data[counter].id} 
                    name={data[counter].name} 
                    sprites={[]} 
                />
            )}

            <button 
                className='btn btn-primary' 
                onClick={ ()=>decrement() } 
                disabled={counter === 0}
            >
                Anterior
            </button>

            <button 
                className='btn btn-primary' 
                onClick={ ()=>increment() } 
                disabled={counter >= (data?.length - 1)}
            >
                Siguiente
            </button>
        </>
    )
}

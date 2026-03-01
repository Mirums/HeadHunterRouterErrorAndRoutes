import {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {setArea} from "../../store/vacancies/vacanciesSlice.ts";
import type {RootState} from "../../store/store.ts";
import {Vacancies} from "../Body/Vacancies/Vacancies.tsx";

export function MoscowVacanciesPage() {
    const dispatch = useDispatch();
    const {vacancies} = useSelector((state: RootState) => state.vacancies)
    useEffect(() => {
        dispatch(setArea('1'))
    }, []);
    return <>
        {vacancies.map((vacancy) => (
            <Vacancies
                key={vacancy.id}
                id={vacancy.id}
                name={vacancy.name}
                url={vacancy.alternate_url}
                isCurrentVacancy={false}
                salary={vacancy.salary}
                employer={vacancy.employer.name}
                schedule={vacancy.schedule.name}
                area={vacancy.area.name}
                experience={vacancy.experience}
            />
        ))}
    </>
}
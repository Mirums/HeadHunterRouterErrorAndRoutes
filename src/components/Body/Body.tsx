import {TextOfBody} from "./SearchSector/TextOfBody/TextOfBody.tsx";
import {SearchOfBody} from "./SearchSector/SearchOfBody/SearchOfBody.tsx";
import {Divider, Group, Stack} from "@mantine/core";
import {SkillsForSearch} from "./SkillsForSearch/SkillsForSearch.tsx";
import {useDispatch, useSelector} from "react-redux";
import type {RootState, AppDispatch} from "../../store/store.ts"
import {useEffect} from "react";
import {PaginationBody} from "./PagintationBody/PaginationBody.tsx";
import {VacanciesLoader} from "./VacanciesLoader/VacanciesLoader.tsx";
import {fetchVacancies} from "../../store/vacancies/vacancies.thunk.ts";
import {TabsMoscowAndPetersburg} from "../TabsMoscowAndPetersburg.tsx";
import {Outlet} from "react-router-dom";

export function Body() {
    const dispatch = useDispatch<AppDispatch>();

    const {loading, searchText, area, page} = useSelector(
        (state: RootState) => state.vacancies
    )

    useEffect(() => {
        dispatch(fetchVacancies());
    }, [dispatch, searchText, area, page]);
    return <>
        <Group justify={'space-between'}>
            <TextOfBody/>
            <SearchOfBody/>
        </Group>
        <Divider mt={24} mb={24}/>
        <Group align={'self-start'} gap={0}>
            <Stack gap={0}>
            <SkillsForSearch/>
            </Stack>

            <Stack>
                <TabsMoscowAndPetersburg/>
                <VacanciesLoader isLoading={loading}/>
                <Outlet/>
            </Stack>
        </Group>
        <PaginationBody/>
    </>
}
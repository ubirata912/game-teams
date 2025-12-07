import { useState } from "react";
import { FlatList } from "react-native";

import { Container} from "./styles";

import { Header } from "@components/Header";
import { Highlight } from "@components/Highlight";
import { GroupCard } from "@components/GroupCard";
import { ListEmpty } from "@components/ListEmpty";
import { Button } from "@components/Button";

export function Groups(){
  const[groups, setGroups] = useState(['Galera do CS'])
  return(
    <Container>
      <Header/>
      <Highlight title="Turma" subtitle="Jogue com a sua turma"/>
      <FlatList
        data={groups}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <GroupCard title={item}/>
        )}
        ListEmptyComponent={() => (
          <ListEmpty message="Cadastre primeira turma" />
        )}
      />

      <Button title = "Criar nova turma"/> 
    </Container>
  )
}



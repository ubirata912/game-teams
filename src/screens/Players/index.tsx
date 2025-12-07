import { Header } from "@components/Header";
import { Highlight } from "@components/Highlight";
import { PlusIcon } from "phosphor-react-native";
import { ButtonIcon } from "@components/ButtonIcon";
import { Container, Form, HeaderList, NumeberOfPlayers } from "./styles";
import { Input } from "@components/Input";
import { Filter } from "@components/Filter";
import { FlatList } from "react-native";
import { useState } from "react";
import { PlayerCard } from "@components/PlayerCard";
import { ListEmpty } from "@components/ListEmpty";
import { Button } from "@components/Button";

export function Players(){
  const [team, setTeam] = useState('')
  const [players, setPlayers] = useState([])
  return(
    <Container>
      <Header showBackButton/>
      <Highlight 
        title="Nome da Turma"
        subtitle="Adicione a galera e separe os times"
      />

      <Form> 
        <Input placeholder="Nome do participante"/>
        <ButtonIcon icon = {PlusIcon}/>
      </Form>
      
      <HeaderList> 
        <FlatList
          data={['Time A', 'Time B']}
          keyExtractor={item => item}
          renderItem={({ item }) => (
            <Filter 
            title={item}
            isActive={item === team}
            onPress={() => setTeam(item)}
            />
          )}
          horizontal
        />
        <NumeberOfPlayers> {players.length} </NumeberOfPlayers>
      </HeaderList>

      <FlatList
        data={players}
        keyExtractor={item => item}
        renderItem={({ item}) =>  (
          <PlayerCard  name ={item}/>
        )}
        ListEmptyComponent={() => (
          <ListEmpty message = "Não há pessoas nesse time" />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          { paddingBottom: 150},
           players.length === 0 && {flex: 1} 
          ]}

      /> 
      <Button title="Remover turma" type="SECONDARY"/>
    </Container>
  )
}
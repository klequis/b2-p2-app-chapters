import { Button } from "~/components/me.button";
import ButtonLink from "~/components/me.button-link";
import { DeleteIcon } from "~/icons/delete-icon";
import { EditIcon } from "~/icons/edit-icon";

export default function Buttons() {
    return (<>
        <h1>Buttons</h1>
        <div style="height: 2rem;"></div>
        <ButtonLink href="/" text="ButtonLink" />
        <div style="height: 2rem;"></div>
        <Button size="md">
            <div>Medium Button</div>
        </Button>
        <div style="height: 2rem;"></div>
        <Button size="md"><EditIcon /></Button>
        <div style="height: 2rem;"></div>
        <Button size="md"><DeleteIcon /></Button>

    </>)
}
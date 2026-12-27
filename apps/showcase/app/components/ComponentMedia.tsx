// Copyright (c) Tribufu
// SPDX-License-Identifier: MIT

import { Carousel, Col, Figure, Image, Row } from "react-bootstrap";
import { Avatar, Section } from "@tribufu/ui";
import dawn from "~/assets/dawn.svg";
import dusk from "~/assets/dusk.svg";
import noon from "~/assets/noon.svg";

const PICTURES = [
    { name: "Dawn", image: dawn },
    { name: "Noon", image: noon },
    { name: "Dusk", image: dusk },
];

export default function ComponentMedia() {
    return (
        <>
            <Section title="Carousel">
                <Carousel interval={null} className="rounded bg-body-tertiary">
                    {PICTURES.map(({ name, image }) => (
                        <Carousel.Item key={name}>
                            <div className="d-flex flex-column align-items-center py-4 px-5">
                                <Image src={image} alt="" width={96} height={96} className="object-fit-contain" />
                                <span className="mt-2 mb-3">{name}</span>
                            </div>
                        </Carousel.Item>
                    ))}
                </Carousel>
            </Section>
            <Section title="Figures and images">
                <Row className="g-3">
                    <Col xs="auto">
                        <Figure className="mb-0">
                            <Figure.Image src={dawn} alt="Hills at dawn" width={80} height={80} rounded />
                            <Figure.Caption>Dawn</Figure.Caption>
                        </Figure>
                    </Col>
                    <Col xs="auto">
                        <Image src={noon} alt="Hills at noon" width={80} height={80} thumbnail />
                    </Col>
                </Row>
            </Section>
            <Section title="Avatars">
                <div className="d-flex flex-wrap align-items-center gap-2">
                    <Avatar name="Ana Souza" />
                    <Avatar name="Example Network" round={false} />
                    <Avatar name="Open Source" size={56} />
                    <Avatar name="Guild Masters" size={32} />
                </div>
            </Section>
        </>
    );
}
